import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  AFTER_LOGIN,
  SIGN_IN_PATH,
  authRoutes,
  matchesRoute,
  protectedRoutes,
  roleRoutes,
} from '@/config/routes';

export const SESSION_COOKIE = 'session';

/**
 * Runs before a page renders. (Next 16 renamed this file from `middleware.ts`
 * to `proxy.ts`; the export is `proxy` rather than `middleware`.)
 *
 * It only asks "is there a session cookie?" — it cannot verify one, because
 * the API that signed it lives elsewhere and this code does not have the key.
 *
 * That makes it a redirect optimisation, not a security boundary. Your API
 * must still authorise every request it receives.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  // Already signed in? Keep them out of the sign-in pages.
  if (matchesRoute(pathname, authRoutes)) {
    if (hasSession) {
      return NextResponse.redirect(new URL(AFTER_LOGIN, request.url));
    }
    return NextResponse.next();
  }

  const roleRoute = Object.keys(roleRoutes).find(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (roleRoute || matchesRoute(pathname, protectedRoutes)) {
    if (!hasSession) {
      const signIn = new URL(SIGN_IN_PATH, request.url);
      signIn.searchParams.set('next', `${pathname}${search}`);
      return NextResponse.redirect(signIn);
    }
    // The role itself is enforced server-side, where the session can be read.
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  // Skip API routes and anything with a file extension — they authorise
  // themselves or are static assets.
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|opengraph-image|robots.txt|sitemap.xml).*)',
  ],
};
