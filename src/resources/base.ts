import {
  EprelApiError,
  EprelAuthError,
  EprelNotFoundError,
  EprelRateLimitError,
  EprelTimeoutError,
} from '../errors.js';
import type { Page, BaseSearchParams } from '../types/common.js';

export interface ResourceConfig {
  apiKey: string;
  baseUrl: string;
  timeout: number;
  maxRetries: number;
  retryDelayMs: number;
  fetch: typeof globalThis.fetch;
}

export abstract class BaseResource {
  constructor(protected readonly config: ResourceConfig) {}

  protected async request<T>(
    path: string,
    params?: Record<string, string | number | boolean | undefined>,
  ): Promise<T> {
    const url = new URL(`${this.config.baseUrl}${path}`);
    // API key passed as query parameter per EPREL public API specification
    url.searchParams.set('key', this.config.apiKey);

    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined) {
          url.searchParams.set(key, String(value));
        }
      }
    }

    let lastError: Error | undefined;

    for (let attempt = 0; attempt <= this.config.maxRetries; attempt++) {
      if (attempt > 0) {
        const delay = this.config.retryDelayMs * 2 ** (attempt - 1);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.config.timeout);

      try {
        const response = await this.config.fetch(url.toString(), {
          method: 'GET',
          signal: controller.signal,
          headers: {
            Accept: 'application/json',
          },
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          return (await response.json()) as T;
        }

        // Non-retryable errors
        if (response.status === 401 || response.status === 403) {
          throw new EprelAuthError();
        }
        if (response.status === 404) {
          throw new EprelNotFoundError(path);
        }

        // Retryable: 429 and 5xx
        if (response.status === 429) {
          const retryAfterHeader = response.headers.get('Retry-After');
          const retryAfter = retryAfterHeader ? parseInt(retryAfterHeader, 10) : undefined;
          lastError = new EprelRateLimitError(retryAfter);
          if (attempt < this.config.maxRetries) continue;
          throw lastError;
        }

        if (response.status >= 500) {
          const text = await response.text().catch(() => '');
          lastError = new EprelApiError(response.status, `Server error: ${response.statusText}`, text);
          if (attempt < this.config.maxRetries) continue;
          throw lastError;
        }

        // Other client errors — not retryable
        const text = await response.text().catch(() => '');
        throw new EprelApiError(response.status, `Request failed: ${response.statusText}`, text);
      } catch (err) {
        clearTimeout(timeoutId);

        if (err instanceof EprelApiError || err instanceof EprelAuthError || err instanceof EprelNotFoundError) {
          throw err;
        }

        if (err instanceof Error && err.name === 'AbortError') {
          lastError = new EprelTimeoutError();
          if (attempt < this.config.maxRetries) continue;
          throw lastError;
        }

        lastError = err instanceof Error ? err : new Error(String(err));
        if (attempt < this.config.maxRetries) continue;
        throw lastError;
      }
    }

    // Should not be reached
    throw lastError ?? new Error('Request failed');
  }

  protected async searchCategory<T, P extends BaseSearchParams = BaseSearchParams>(
    category: string,
    params?: P,
  ): Promise<Page<T>> {
    const flat: Record<string, string | number | boolean | undefined> = {};
    if (params) {
      for (const [k, v] of Object.entries(params) as [string, unknown][]) {
        if (v !== undefined && (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean')) {
          flat[k] = v;
        }
      }
    }
    return this.request<Page<T>>(`/products/${category}`, flat);
  }

  protected async getByIdInCategory<T>(category: string, id: number): Promise<T> {
    return this.request<T>(`/products/${category}/${id}`);
  }
}
