import 'server-only';

import type { UserRole } from '@/types/auth';

/**
 * The shape of stored data, independent of where it is stored.
 *
 * `UserRecord` is the only place the password hash exists. Nothing outside
 * `src/server` should ever see it — `toUser()` in `users.repository.ts` is the
 * boundary that strips it.
 */
export interface UserRecord {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  passwordHash: string;
  createdAt: string;
}

export interface PostRecord {
  id: string;
  title: string;
  body: string;
  authorId: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ListOptions {
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
