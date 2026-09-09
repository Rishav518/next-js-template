export interface ApiErrorShape {
  message: string;
  code?: string;
  status: number;
  details?: unknown;
}

/** Every non-2xx response from the API surfaces as one of these. */
export class ApiError extends Error implements ApiErrorShape {
  readonly code?: string;
  readonly status: number;
  readonly details?: unknown;

  constructor({ message, code, status, details }: ApiErrorShape) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.details = details;
  }

  get isUnauthorized() {
    return this.status === 401;
  }

  get isForbidden() {
    return this.status === 403;
  }

  get isNotFound() {
    return this.status === 404;
  }

  /** 5xx and network failures are worth retrying; 4xx are not. */
  get isRetryable() {
    return this.status === 0 || this.status >= 500;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

/** Best-effort human-readable message for any thrown value. */
export function toErrorMessage(
  error: unknown,
  fallback = 'Something went wrong. Please try again.'
): string {
  if (isApiError(error)) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
