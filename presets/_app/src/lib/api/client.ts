import { env } from '@/config/env';
import { ApiError } from './errors';

type Query = Record<string, string | number | boolean | null | undefined>;

export interface RequestOptions extends Omit<RequestInit, 'body' | 'method'> {
  /** Appended as a query string; `null`/`undefined` values are dropped. */
  query?: Query;
  /** Milliseconds before the request is aborted. */
  timeout?: number;
  /** Skip the single-flight token refresh on a 401. */
  skipRefresh?: boolean;
  /** Next.js fetch cache hints, honoured on the server. */
  next?: { revalidate?: number | false; tags?: string[] };
}

const DEFAULT_TIMEOUT = 15_000;

function buildUrl(path: string, query?: Query): string {
  const url = /^https?:\/\//.test(path)
    ? new URL(path)
    : new URL(
        path.startsWith('/') ? path.slice(1) : path,
        `${env.NEXT_PUBLIC_API_URL.replace(/\/$/, '')}/`
      );

  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== null && value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

/**
 * Combine the caller's abort signal with a timeout, so whichever fires first
 * cancels the request.
 */
function resolveSignal(
  signal: AbortSignal | null | undefined,
  timeout: number
): AbortSignal {
  const timeoutSignal = AbortSignal.timeout(timeout);
  return signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal;
}

async function parseBody(response: Response): Promise<unknown> {
  if (
    response.status === 204 ||
    response.headers.get('content-length') === '0'
  ) {
    return null;
  }
  const type = response.headers.get('content-type') ?? '';
  if (type.includes('application/json')) {
    return response.json().catch(() => null);
  }
  return response.text();
}

// ---------------------------------------------------------------------------
// Single-flight refresh: concurrent 401s wait on one refresh call, not N.
// ---------------------------------------------------------------------------
let refreshInFlight: Promise<boolean> | null = null;

async function refreshSession(): Promise<boolean> {
  refreshInFlight ??= (async () => {
    try {
      const response = await fetch(buildUrl('/auth/refresh'), {
        method: 'POST',
        credentials: 'include',
        headers: { accept: 'application/json' },
      });
      return response.ok;
    } catch {
      return false;
    } finally {
      // Let the next 401 start a fresh attempt.
      queueMicrotask(() => {
        refreshInFlight = null;
      });
    }
  })();

  return refreshInFlight;
}

async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  options: RequestOptions = {}
): Promise<T> {
  const {
    query,
    timeout = DEFAULT_TIMEOUT,
    skipRefresh = false,
    headers,
    signal,
    ...rest
  } = options;

  const isFormData =
    typeof FormData !== 'undefined' && body instanceof FormData;

  let response: Response;
  try {
    response = await fetch(buildUrl(path, query), {
      ...rest,
      method,
      // Session cookies travel with every request; the API must send
      // Access-Control-Allow-Credentials for cross-origin use.
      credentials: rest.credentials ?? 'include',
      signal: resolveSignal(signal, timeout),
      headers: {
        accept: 'application/json',
        ...(isFormData ? {} : { 'content-type': 'application/json' }),
        ...headers,
      },
      body:
        body === undefined
          ? undefined
          : isFormData
            ? body
            : JSON.stringify(body),
    });
  } catch (error) {
    const aborted = error instanceof Error && error.name === 'TimeoutError';
    throw new ApiError({
      message: aborted
        ? `Request timed out after ${timeout}ms.`
        : 'Network request failed. Check your connection and try again.',
      code: aborted ? 'TIMEOUT' : 'NETWORK_ERROR',
      status: 0,
      details: error,
    });
  }

  if (response.status === 401 && !skipRefresh) {
    if (await refreshSession()) {
      return request<T>(method, path, body, { ...options, skipRefresh: true });
    }
  }

  const payload = await parseBody(response);

  if (!response.ok) {
    const shape = (payload ?? {}) as {
      message?: string;
      error?: string;
      code?: string;
      details?: unknown;
    };
    throw new ApiError({
      message:
        shape.message ?? shape.error ?? response.statusText ?? 'Request failed',
      code: shape.code,
      status: response.status,
      details: shape.details ?? payload,
    });
  }

  return payload as T;
}

/**
 * Thin, typed wrapper over `fetch`. It centralises the base URL, JSON encoding,
 * timeouts, error shape and token refresh — call it from `src/services`, not
 * from components.
 */
export const api = {
  get: <T>(path: string, options?: RequestOptions) =>
    request<T>('GET', path, undefined, options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>('POST', path, body, options),
  put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>('PUT', path, body, options),
  patch: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>('PATCH', path, body, options),
  delete: <T>(path: string, options?: RequestOptions) =>
    request<T>('DELETE', path, undefined, options),
};
