import { env } from '@/config/env';
import { ApiClientError } from './types';
import type { ApiRequestConfig, HttpMethod } from './types';
import {
  applyAuthHeader,
  buildUrl,
  handleResponse,
  refreshAccessToken,
} from './interceptor';

const DEFAULT_TIMEOUT = 30000;

function createTimeoutSignal(timeout: number): AbortSignal | undefined {
  if (typeof AbortController === 'undefined') return undefined;
  const controller = new AbortController();
  setTimeout(() => controller.abort(), timeout);
  return controller.signal;
}

async function request<T>(
  method: HttpMethod,
  endpoint: string,
  config: ApiRequestConfig = {},
  body?: unknown
): Promise<T> {
  const {
    headers = {},
    params,
    timeout = DEFAULT_TIMEOUT,
    signal,
    isRetry = false,
  } = config;

  const timeoutSignal = createTimeoutSignal(timeout);
  const finalSignal = signal ?? timeoutSignal;

  const requestHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...applyAuthHeader(headers),
  };

  const url = buildUrl(endpoint, params);

  const response = await fetch(url, {
    method,
    headers: requestHeaders,
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include',
    signal: finalSignal,
  });

  try {
    return await handleResponse<T>(response);
  } catch (error) {
    if (
      error instanceof ApiClientError &&
      error.code === 'TOKEN_REFRESHED' &&
      !isRetry
    ) {
      return request<T>(method, endpoint, { ...config, isRetry: true }, body);
    }
    throw error;
  }
}

export const apiClient = {
  get<T>(endpoint: string, config?: ApiRequestConfig): Promise<T> {
    return request<T>('GET', endpoint, config);
  },
  post<T>(
    endpoint: string,
    body?: unknown,
    config?: ApiRequestConfig
  ): Promise<T> {
    return request<T>('POST', endpoint, config, body);
  },
  put<T>(
    endpoint: string,
    body?: unknown,
    config?: ApiRequestConfig
  ): Promise<T> {
    return request<T>('PUT', endpoint, config, body);
  },
  patch<T>(
    endpoint: string,
    body?: unknown,
    config?: ApiRequestConfig
  ): Promise<T> {
    return request<T>('PATCH', endpoint, config, body);
  },
  delete<T>(endpoint: string, config?: ApiRequestConfig): Promise<T> {
    return request<T>('DELETE', endpoint, config);
  },
};

export { refreshAccessToken };
export { env };
