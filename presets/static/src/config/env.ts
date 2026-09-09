import { z } from 'zod';

/**
 * Environment contract for a static export.
 *
 * Everything here is inlined into the bundle at build time — there is no
 * server to read `process.env` at run time. Changing a value means rebuilding,
 * and no value here can be a secret.
 */
const schema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  NEXT_PUBLIC_SITE_URL: z.url().default('http://localhost:3000'),
  /**
   * Where the contact form posts. A static site cannot handle its own
   * submissions, so this points at a form service or a serverless function.
   * Leave it unset and the form falls back to a mailto link.
   */
  NEXT_PUBLIC_CONTACT_ENDPOINT: z.url().optional(),
});

const parsed = schema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_CONTACT_ENDPOINT: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT,
});

if (!parsed.success) {
  const detail = parsed.error.issues
    .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
    .join('\n');
  throw new Error(`Invalid environment variables:\n${detail}`);
}

export const env = {
  ...parsed.data,
  isProduction: parsed.data.NODE_ENV === 'production',
  isDevelopment: parsed.data.NODE_ENV === 'development',
} as const;

export type Env = typeof env;
