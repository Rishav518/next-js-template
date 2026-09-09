import { z } from 'zod';
import { api } from '@/lib/api';
import type { Paginated, PaginationParams } from '@/types/common';

/**
 * A worked example of a resource service. Copy this file per resource: schema,
 * inferred types, then one function per endpoint. Components import these —
 * never `api` directly.
 */
export const postSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string(),
  authorId: z.string(),
  published: z.boolean(),
  createdAt: z.string(),
});

export const createPostSchema = postSchema
  .pick({ title: true, body: true })
  .extend({
    title: z.string().min(3, 'Give it a title of at least 3 characters.'),
    body: z.string().min(1, 'Write something.'),
    published: z.boolean().default(false),
  });

export type Post = z.infer<typeof postSchema>;
export type CreatePostInput = z.input<typeof createPostSchema>;

export const postsService = {
  list: (params: PaginationParams = {}) =>
    api.get<Paginated<Post>>('/posts', { query: { ...params } }),

  get: (id: string) => api.get<Post>(`/posts/${id}`),

  create: (input: CreatePostInput) => api.post<Post>('/posts', input),

  update: (id: string, input: Partial<CreatePostInput>) =>
    api.patch<Post>(`/posts/${id}`, input),

  remove: (id: string) => api.delete<{ success: true }>(`/posts/${id}`),
};

/** Query keys in one place, so invalidation never drifts from fetching. */
export const postKeys = {
  all: ['posts'] as const,
  list: (params: PaginationParams = {}) => ['posts', 'list', params] as const,
  detail: (id: string) => ['posts', 'detail', id] as const,
};
