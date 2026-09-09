import 'server-only';

import { cookies } from 'next/headers';
import { SignJWT, jwtVerify } from 'jose';
import { serverEnv } from '@/server/env';
import { isUserRole } from '@/types/auth';
import type { UserRole } from '@/types/auth';

export const SESSION_COOKIE = 'session';

const ALGORITHM = 'HS256';
const secret = new TextEncoder().encode(serverEnv.AUTH_SECRET);

export interface SessionPayload {
  userId: string;
  email: string;
  role: UserRole;
}

/**
 * Sessions are signed JWTs in an httpOnly cookie.
 *
 * httpOnly keeps the token out of reach of JavaScript, so an XSS bug cannot
 * steal it. sameSite=lax stops it riding along on cross-site form posts while
 * still surviving normal top-level navigation.
 *
 * The token is signed, not encrypted: the payload is readable by anyone
 * holding the cookie. Keep it to identifiers — never put anything sensitive
 * in it.
 */
export async function signSessionToken(
  payload: SessionPayload
): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: ALGORITHM })
    .setSubject(payload.userId)
    .setIssuedAt()
    .setExpirationTime(`${serverEnv.SESSION_MAX_AGE_SECONDS}s`)
    .sign(secret);
}

/**
 * Verify a token's signature and expiry. Safe to call from middleware — it
 * touches no Node-only API.
 */
export async function verifySessionToken(
  token: string | undefined
): Promise<SessionPayload | null> {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: [ALGORITHM],
    });

    // Never trust a decoded payload's shape — validate before use.
    if (
      typeof payload.userId === 'string' &&
      typeof payload.email === 'string' &&
      isUserRole(payload.role)
    ) {
      return {
        userId: payload.userId,
        email: payload.email,
        role: payload.role,
      };
    }
    return null;
  } catch {
    // Bad signature, expired, or malformed — all mean "not signed in".
    return null;
  }
}

export async function createSession(payload: SessionPayload): Promise<void> {
  const token = await signSessionToken(payload);
  const store = await cookies();

  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: serverEnv.SESSION_MAX_AGE_SECONDS,
  });
}

/** The current session, or `null`. Reads the cookie and verifies it. */
export async function getSession(): Promise<SessionPayload | null> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}
