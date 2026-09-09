import { createSession, getSession } from '@/server/auth/session';
import { HttpError, json, withRoute } from '@/server/http';

/**
 * Sliding session. The API client calls this once after any 401 and retries
 * the original request if it succeeds.
 *
 * It re-issues the cookie only when the current one is still valid, so it
 * extends an active session but cannot resurrect an expired one. A user who
 * keeps using the app stays signed in; one who walks away is signed out.
 */
export const POST = withRoute(async () => {
  const session = await getSession();

  if (!session) {
    throw new HttpError(
      401,
      'Session expired. Please sign in again.',
      'SESSION_EXPIRED'
    );
  }

  await createSession(session);
  return json({ success: true });
});
