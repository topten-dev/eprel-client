export class EprelError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly data?: unknown,
  ) {
    super(message);
    this.name = 'EprelError';
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class EprelApiError extends EprelError {
  constructor(
    public override readonly status: number,
    message: string,
    data?: unknown,
  ) {
    super(message, status, data);
    this.name = 'EprelApiError';
  }
}

export class EprelAuthError extends EprelError {
  constructor() {
    super('Invalid or missing API key', 401);
    this.name = 'EprelAuthError';
  }
}

export class EprelRateLimitError extends EprelError {
  constructor(public readonly retryAfter?: number) {
    super('Rate limit exceeded', 429);
    this.name = 'EprelRateLimitError';
  }
}

export class EprelNotFoundError extends EprelError {
  constructor(resource: string) {
    super(`Resource not found: ${resource}`, 404);
    this.name = 'EprelNotFoundError';
  }
}

export class EprelTimeoutError extends EprelError {
  constructor() {
    super('Request timed out');
    this.name = 'EprelTimeoutError';
  }
}
