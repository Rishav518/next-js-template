import { z } from 'zod';
import { db } from '@/server/db';
import { requireApiUser } from '@/server/auth/guard';
import { created, json, parseBody, parseQuery, withRoute } from '@/server/http';

const listQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(10),
  sortBy: z.enum(['createdAt', 'updatedAt', 'title']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

const createBodySchema = z.object({
  title: z
    .string()
    .min(3, 'Give it a title of at least 3 characters.')
    .max(200),
  body: z.string().min(1, 'Write something.').max(10_000),
  published: z.boolean().default(false),
});

export const GET = withRoute(async (request) => {
  const query = parseQuery(request, listQuerySchema);
  const posts = await db.posts.list(query);
  return json(posts);
});

export const POST = withRoute(async (request) => {
  const user = await requireApiUser();
  const input = await parseBody(request, createBodySchema);

  // The author is the session's user, never a value from the body.
  const post = await db.posts.create({ ...input, authorId: user.id });
  return created(post);
});
