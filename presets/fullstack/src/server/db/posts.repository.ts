import 'server-only';

import type { Paginated } from '@/types/common';
import type { ListOptions, PostRecord } from './schema';
import { nextId, ready, store } from './store';

export interface CreatePostInput {
  title: string;
  body: string;
  authorId: string;
  published?: boolean;
}

export type UpdatePostInput = Partial<
  Pick<PostRecord, 'title' | 'body' | 'published'>
>;

const MAX_PAGE_SIZE = 100;

export const postsRepository = {
  async list({
    page = 1,
    pageSize = 10,
    sortBy = 'createdAt',
    sortOrder = 'desc',
  }: ListOptions = {}): Promise<Paginated<PostRecord>> {
    await ready();

    // Clamp rather than trust: an unbounded pageSize is a cheap way for a
    // caller to make the server do unbounded work.
    const size = Math.min(Math.max(pageSize, 1), MAX_PAGE_SIZE);
    const current = Math.max(page, 1);

    const all = [...store.posts.values()].sort((a, b) => {
      const left = String(a[sortBy as keyof PostRecord] ?? '');
      const right = String(b[sortBy as keyof PostRecord] ?? '');
      return sortOrder === 'asc'
        ? left.localeCompare(right)
        : right.localeCompare(left);
    });

    const start = (current - 1) * size;

    return {
      items: all.slice(start, start + size),
      total: all.length,
      page: current,
      pageSize: size,
      totalPages: Math.max(Math.ceil(all.length / size), 1),
    };
  },

  async findById(id: string): Promise<PostRecord | null> {
    await ready();
    return store.posts.get(id) ?? null;
  },

  async create({
    title,
    body,
    authorId,
    published = false,
  }: CreatePostInput): Promise<PostRecord> {
    await ready();
    const now = new Date().toISOString();
    const record: PostRecord = {
      id: nextId(),
      title,
      body,
      authorId,
      published,
      createdAt: now,
      updatedAt: now,
    };
    store.posts.set(record.id, record);
    return record;
  },

  async update(id: string, input: UpdatePostInput): Promise<PostRecord | null> {
    await ready();
    const existing = store.posts.get(id);
    if (!existing) return null;

    const updated: PostRecord = {
      ...existing,
      ...input,
      updatedAt: new Date().toISOString(),
    };
    store.posts.set(id, updated);
    return updated;
  },

  async remove(id: string): Promise<boolean> {
    await ready();
    return store.posts.delete(id);
  },
};
