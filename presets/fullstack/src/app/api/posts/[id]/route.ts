import { z } from 'zod';
import { db } from '@/server/db';
import { requireApiUser } from '@/server/auth/guard';
import {
  HttpError,
  json,
  noContent,
  parseBody,
  withRoute,
} from '@/server/http';
import { hasRole } from '@/types/auth';
import type { User } from '@/types/auth';
import type { PostRecord } from '@/server/db';

// Dynamic params are a promise in Next 15+.
type Context = { params: Promise<{ id: string }> };

const updateBodySchema = z
  .object({
    title: z.string().min(3).max(200).optional(),
    body: z.string().min(1).max(10_000).optional(),
    published: z.boolean().optional(),
  })
  .refine((values) => Object.keys(values).length > 0, {
    message: 'Provide at least one field to update.',
  });

/** Owners may edit their own posts; admins may edit anyone's. */
function assertCanMutate(user: User, post: PostRecord): void {
  if (post.authorId !== user.id && !hasRole(user.role, ['admin'])) {
    throw new HttpError(
      403,
      'You do not have access to this post.',
      'FORBIDDEN'
    );
  }
}

async function loadPost(context: Context): Promise<PostRecord> {
  const { id } = await context.params;
  const post = await db.posts.findById(id);
  if (!post) {
    throw new HttpError(404, 'Post not found.', 'NOT_FOUND');
  }
  return post;
}

export const GET = withRoute<Context>(async (_request, context) => {
  return json(await loadPost(context));
});

export const PATCH = withRoute<Context>(async (request, context) => {
  const user = await requireApiUser();
  const post = await loadPost(context);
  assertCanMutate(user, post);

  const input = await parseBody(request, updateBodySchema);
  return json(await db.posts.update(post.id, input));
});

export const DELETE = withRoute<Context>(async (_request, context) => {
  const user = await requireApiUser();
  const post = await loadPost(context);
  assertCanMutate(user, post);

  await db.posts.remove(post.id);
  return noContent();
});
