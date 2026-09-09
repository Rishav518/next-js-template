import 'server-only';

import { hashPassword } from '@/server/auth/password';
import type { PostRecord, UserRecord } from './schema';

/**
 * In-memory storage so the template runs with `npm run dev` and nothing else.
 *
 * ---------------------------------------------------------------------------
 * READ THIS BEFORE SHIPPING
 *
 * This is a development stand-in, not a database:
 *   - every server restart wipes it;
 *   - each serverless instance gets its own copy, so two requests can see
 *     different data;
 *   - it does not survive a deploy.
 *
 * Replace it with a real database before production. `src/server/db/index.ts`
 * is the seam — the repositories are the only code that touches this file, so
 * swapping the storage means rewriting those and nothing else.
 * ---------------------------------------------------------------------------
 */
interface Tables {
  users: Map<string, UserRecord>;
  posts: Map<string, PostRecord>;
}

// Survives Hot Module Replacement in development, where module state is
// otherwise thrown away on every edit.
const globalForStore = globalThis as typeof globalThis & {
  __templateStore?: Tables;
  __templateSeeded?: Promise<void>;
};

export const store: Tables =
  globalForStore.__templateStore ??
  (globalForStore.__templateStore = { users: new Map(), posts: new Map() });

export function nextId(): string {
  return crypto.randomUUID();
}

const SEED_PASSWORD = 'Password123';

async function seed(): Promise<void> {
  if (store.users.size > 0) return;

  const now = new Date().toISOString();
  const passwordHash = await hashPassword(SEED_PASSWORD);

  const admin: UserRecord = {
    id: nextId(),
    email: 'admin@example.com',
    name: 'Ada Admin',
    role: 'admin',
    passwordHash,
    createdAt: now,
  };

  const member: UserRecord = {
    id: nextId(),
    email: 'user@example.com',
    name: 'Sam User',
    role: 'user',
    passwordHash,
    createdAt: now,
  };

  store.users.set(admin.id, admin);
  store.users.set(member.id, member);

  const posts: PostRecord[] = [
    {
      id: nextId(),
      title: 'Your data layer is one file away',
      body: 'The repositories in src/server/db are the only code that touches storage. Rewrite them against Prisma, Drizzle or raw SQL and nothing above them changes.',
      authorId: admin.id,
      published: true,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: nextId(),
      title: 'A draft, for the empty state',
      body: 'Unpublished, so the dashboard has something to render in both states.',
      authorId: member.id,
      published: false,
      createdAt: now,
      updatedAt: now,
    },
  ];

  for (const post of posts) store.posts.set(post.id, post);
}

/**
 * Seed once per process. Repositories await this, so the first query is
 * always served from a populated store no matter which route arrives first.
 */
export function ready(): Promise<void> {
  return (globalForStore.__templateSeeded ??= seed());
}

/** Credentials for the seeded accounts, surfaced on the sign-in page in dev. */
export const seedCredentials = {
  admin: { email: 'admin@example.com', password: SEED_PASSWORD },
  user: { email: 'user@example.com', password: SEED_PASSWORD },
} as const;
