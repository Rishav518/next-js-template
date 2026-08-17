import { useAuthStore } from '@/store/auth.store';
import { env } from '@/config/env';
import { ApiClientError } from './types';
import type { ApiRequestConfig } from './types';

const TOKEN_STORAGE_KEY = 'auth-token';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  const token = useAuthStore.getState().token;
  return token ?? localStorage.getItem(TOKEN_STORAGE_KEY);
}

let isRefreshing = false;
let refreshPromise: Promise<string | null> | null = null;

export async function refreshAccessToken(): Promise<string | null> {
  if (isRefreshing && refreshPromise) {
    return refreshPromise;
  }

  isRefreshing = true;
  refreshPromise = (async () => {
    try {
      const response = await fetch(`${env.apiUrl}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        useAuthStore.getState().reset();
        return null;
      }

      const data = await response.json();
      const newToken = data?.data?.token ?? data?.token;
      if (newToken) {
        useAuthStore.getState().setToken(newToken);
        return newToken;
      }
      return null;
    } catch {
      useAuthStore.getState().reset();
      return null;
    } finally {
      isRefreshing = false;
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

export function applyAuthHeader(
  headers: Record<string, string>
): Record<string, string> {
  const token = getToken();
  if (token) {
    return { ...headers, Authorization: `Bearer ${token}` };
  }
  return headers;
}

export function buildUrl(
  endpoint: string,
  params?: ApiRequestConfig['params']
): string {
  const url = new URL(
    endpoint.startsWith('http') ? endpoint : `${env.apiUrl}${endpoint}`
  );
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }
  return url.toString();
}

export async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let errorBody: { message?: string; code?: string; details?: unknown };
    try {
      errorBody = await response.json();
    } catch {
      errorBody = {};
    }

    if (response.status === 401) {
      const refreshed = await refreshAccessToken();
      if (refreshed) {
        throw new ApiClientError({
          message: 'Token refreshed — retry request',
          statusCode: 401,
          code: 'TOKEN_REFRESHED',
        });
      }
    }

    throw new ApiClientError({
      message: errorBody.message ?? response.statusText,
      statusCode: response.status,
      code: errorBody.code,
      details: errorBody.details,
    });
  }

  return response.json() as Promise<T>;
}
