import { z } from 'zod';

/**
 * Client-safe environment. Everything here is inlined into the browser
 * bundle, so it must never contain a secret.
 *
 * Server-only values (signing keys, database URLs) live in
 * `src/server/env.ts`, which cannot be imported from a client component.
 */
const schema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  NEXT_PUBLIC_SITE_URL: z.url().default('http://localhost:3000'),
});

const parsed = schema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

if (!parsed.success) {
  const detail = parsed.error.issues
    .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
    .join('\n');
  throw new Error(`Invalid environment variables:\n${detail}`);
}

export const env = {
  ...parsed.data,
  /**
   * This app serves its own API, so the base URL is always same-origin.
   * Absolute rather than `/api` so the client works during server rendering
   * too, where relative URLs have no origin to resolve against.
   */
  NEXT_PUBLIC_API_URL: `${parsed.data.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')}/api`,
  isProduction: parsed.data.NODE_ENV === 'production',
  isDevelopment: parsed.data.NODE_ENV === 'development',
} as const;

export type Env = typeof env;
