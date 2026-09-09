import 'server-only';

import { postsRepository } from './posts.repository';
import { usersRepository } from './users.repository';

/**
 * The data layer's public face. Everything above it — route handlers, server
 * components, guards — imports `db` and nothing else, so this object is the
 * single seam between the app and its storage.
 *
 * ---------------------------------------------------------------------------
 * SWAPPING IN A REAL DATABASE
 *
 * The default adapter keeps rows in memory: it resets on restart and is not
 * shared between serverless instances. Fine for `npm run dev`, wrong for
 * production.
 *
 * To move to a real database, rewrite the two repository files against your
 * client of choice and leave their signatures alone. Nothing outside
 * `src/server/db/` needs to change.
 *
 *   Prisma      npm i @prisma/client && npm i -D prisma && npx prisma init
 *               Replace the `store` calls with `prisma.post.findMany(...)`.
 *
 *   Drizzle     npm i drizzle-orm postgres && npm i -D drizzle-kit
 *               Move `schema.ts` to Drizzle table definitions.
 *
 *   Supabase    npm i @supabase/supabase-js
 *               Use the service-role key here, server-side only.
 *
 * Then delete `store.ts` — nothing else imports it.
 * ---------------------------------------------------------------------------
 */
export const db = {
  users: usersRepository,
  posts: postsRepository,
};

export type Database = typeof db;

export type { PostRecord, UserRecord, ListOptions } from './schema';
export { seedCredentials } from './store';
