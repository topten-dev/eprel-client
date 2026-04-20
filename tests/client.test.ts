import { describe, it, expect, vi, beforeEach } from 'vitest';
import { EprelClient } from '../src/client.js';
import { EprelAuthError, EprelNotFoundError, EprelRateLimitError, EprelTimeoutError } from '../src/errors.js';

const mockFetch = vi.fn<typeof fetch>();

const makeClient = () =>
  new EprelClient({
    apiKey: 'test-key',
    baseUrl: 'https://eprel.example.com/api',
    maxRetries: 0,
    fetch: mockFetch,
  });

function okResponse(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

function errorResponse(status: number): Response {
  return new Response('', { status });
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('EprelClient', () => {
  it('throws if apiKey is empty', () => {
    expect(() => new EprelClient({ apiKey: '' })).toThrow(TypeError);
  });

  it('throws if apiKey is blank', () => {
    expect(() => new EprelClient({ apiKey: '   ' })).toThrow(TypeError);
  });

  it('appends api key as query param', async () => {
    const client = makeClient();
    mockFetch.mockResolvedValueOnce(okResponse({ data: [], count: 0, total: 0, page: 0, pageCount: 0 }));

    await client.dishwashers2019.search();

    const calledUrl = new URL((mockFetch.mock.calls[0] as [string])[0]);
    expect(calledUrl.searchParams.get('key')).toBe('test-key');
  });

  it('passes search params as query string', async () => {
    const client = makeClient();
    mockFetch.mockResolvedValueOnce(okResponse({ data: [], count: 0, total: 0, page: 0, pageCount: 0 }));

    await client.dishwashers2019.search({ energyClass: 'A', size: 10, page: 1 });

    const calledUrl = new URL((mockFetch.mock.calls[0] as [string])[0]);
    expect(calledUrl.searchParams.get('energyClass')).toBe('A');
    expect(calledUrl.searchParams.get('size')).toBe('10');
    expect(calledUrl.searchParams.get('page')).toBe('1');
  });

  it('returns typed page result from search', async () => {
    const client = makeClient();
    const fixture = { data: [{ eprelRegistrationNumber: 1 }], count: 1, total: 1, page: 0, pageCount: 1 };
    mockFetch.mockResolvedValueOnce(okResponse(fixture));

    const result = await client.dishwashers2019.search();
    expect(result.total).toBe(1);
    expect(result.data[0]?.eprelRegistrationNumber).toBe(1);
  });

  it('throws EprelAuthError on 401', async () => {
    const client = makeClient();
    mockFetch.mockResolvedValueOnce(errorResponse(401));
    await expect(client.dishwashers2019.search()).rejects.toBeInstanceOf(EprelAuthError);
  });

  it('throws EprelAuthError on 403', async () => {
    const client = makeClient();
    mockFetch.mockResolvedValueOnce(errorResponse(403));
    await expect(client.dishwashers2019.search()).rejects.toBeInstanceOf(EprelAuthError);
  });

  it('throws EprelNotFoundError on 404', async () => {
    const client = makeClient();
    mockFetch.mockResolvedValueOnce(errorResponse(404));
    await expect(client.dishwashers2019.getById(999)).rejects.toBeInstanceOf(EprelNotFoundError);
  });

  it('throws EprelRateLimitError on 429', async () => {
    const client = makeClient();
    mockFetch.mockResolvedValueOnce(errorResponse(429));
    await expect(client.dishwashers2019.search()).rejects.toBeInstanceOf(EprelRateLimitError);
  });

  it('throws EprelTimeoutError when fetch is aborted', async () => {
    const client = new EprelClient({
      apiKey: 'test-key',
      baseUrl: 'https://eprel.example.com/api',
      timeout: 1,
      maxRetries: 0,
      fetch: () => new Promise((_resolve, reject) => {
        // Simulate abort immediately
        const err = new Error('Aborted');
        err.name = 'AbortError';
        reject(err);
      }),
    });
    await expect(client.dishwashers2019.search()).rejects.toBeInstanceOf(EprelTimeoutError);
  });
});

describe('EprelClient resources', () => {
  it('exposes all 16 category resources', () => {
    const client = makeClient();
    expect(client.dishwashers2019).toBeDefined();
    expect(client.washingMachines2019).toBeDefined();
    expect(client.washerDriers2019).toBeDefined();
    expect(client.refrigeratingAppliances2019).toBeDefined();
    expect(client.electronicDisplays).toBeDefined();
    expect(client.lightSources).toBeDefined();
    expect(client.tyres).toBeDefined();
    expect(client.airConditioners).toBeDefined();
    expect(client.televisions).toBeDefined();
    expect(client.tumbleDryers2023).toBeDefined();
    expect(client.spaceHeaters).toBeDefined();
    expect(client.waterHeaters).toBeDefined();
    expect(client.directSalesRefrigeration).toBeDefined();
    expect(client.smartphonesTablets).toBeDefined();
    expect(client.residentialVentilationUnits).toBeDefined();
    expect(client.localSpaceHeaters).toBeDefined();
  });
});
