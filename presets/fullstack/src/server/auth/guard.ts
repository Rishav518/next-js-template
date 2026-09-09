import 'server-only';

import { redirect } from 'next/navigation';
import { SIGN_IN_PATH } from '@/config/routes';
import { db } from '@/server/db';
import { getSession } from '@/server/auth/session';
import { hasRole } from '@/types/auth';
import type { User, UserRole } from '@/types/auth';
import { HttpError } from '@/server/http';

/**
 * Authorisation for server components and route handlers.
 *
 * Middleware only checks that a cookie exists; these functions verify the
 * signature and load the user. Every protected page and endpoint must call
 * one of them — that is where the real boundary lives.
 */

/** The signed-in user, or `null`. Never throws. */
export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();
  if (!session) return null;
  return db.users.findById(session.userId);
}

/** For pages: redirect to sign-in when there is no session. */
export async function requireUser(nextPath?: string): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    const target = new URLSearchParams(nextPath ? { next: nextPath } : {});
    redirect(`${SIGN_IN_PATH}${target.size ? `?${target}` : ''}`);
  }
  return user;
}

/** For pages: redirect unless the user holds one of `roles`. */
export async function requireRole(
  roles: readonly UserRole[],
  nextPath?: string
): Promise<User> {
  const user = await requireUser(nextPath);
  if (!hasRole(user.role, roles)) {
    redirect('/dashboard');
  }
  return user;
}

/** For route handlers: throw 401 rather than redirecting. */
export async function requireApiUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    throw new HttpError(401, 'You must be signed in.', 'UNAUTHENTICATED');
  }
  return user;
}

/** For route handlers: throw 403 when the role is insufficient. */
export async function requireApiRole(
  roles: readonly UserRole[]
): Promise<User> {
  const user = await requireApiUser();
  if (!hasRole(user.role, roles)) {
    throw new HttpError(403, 'You do not have access to this.', 'FORBIDDEN');
  }
  return user;
}
