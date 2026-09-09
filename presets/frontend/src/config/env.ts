import { z } from 'zod';

/**
 * Environment contract. Anything read from `process.env` belongs here so a
 * missing or malformed value fails loudly at boot instead of silently at
 * runtime.
 *
 * `NEXT_PUBLIC_*` values are inlined into the client bundle at build time, so
 * they must be referenced explicitly below — `process.env[name]` does not work.
 */
const schema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  NEXT_PUBLIC_SITE_URL: z.url().default('http://localhost:3000'),
  /** Base URL of the API this frontend talks to. */
  NEXT_PUBLIC_API_URL: z.url(),
});

const parsed = schema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});

if (!parsed.success) {
  const detail = parsed.error.issues
    .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
    .join('\n');
  throw new Error(
    `Invalid environment variables:\n${detail}\n\nCopy .env.example to .env.local and fill it in.`
  );
}

export const env = {
  ...parsed.data,
  isProduction: parsed.data.NODE_ENV === 'production',
  isDevelopment: parsed.data.NODE_ENV === 'development',
} as const;

export type Env = typeof env;
