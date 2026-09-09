import 'server-only';

import { z } from 'zod';

/**
 * Server-only environment. The `server-only` import above makes it a build
 * error to reach this module from a client component, so these values can
 * never end up in the browser bundle.
 */
const schema = z.object({
  /**
   * Signing key for session cookies. Must be at least 32 bytes of real
   * entropy — generate one with:
   *   node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
   *
   * Rotating it invalidates every existing session.
   */
  AUTH_SECRET: z
    .string()
    .min(
      32,
      "AUTH_SECRET must be at least 32 characters. Generate one with: node -e \"console.log(require('node:crypto').randomBytes(32).toString('base64url'))\""
    ),

  /** Connection string for your database. Unused by the in-memory adapter. */
  DATABASE_URL: z.string().optional(),

  /** How long a session lasts. */
  SESSION_MAX_AGE_SECONDS: z.coerce
    .number()
    .int()
    .positive()
    .default(60 * 60 * 24 * 7),
});

const parsed = schema.safeParse({
  AUTH_SECRET: process.env.AUTH_SECRET,
  DATABASE_URL: process.env.DATABASE_URL,
  SESSION_MAX_AGE_SECONDS: process.env.SESSION_MAX_AGE_SECONDS,
});

if (!parsed.success) {
  const detail = parsed.error.issues
    .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
    .join('\n');
  throw new Error(
    `Invalid server environment variables:\n${detail}\n\nCopy .env.example to .env.local and fill it in.`
  );
}

export const serverEnv = parsed.data;
