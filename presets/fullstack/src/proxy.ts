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
import { SESSION_COOKIE, verifySessionToken } from '@/server/auth/session';
import { hasRole } from '@/types/auth';

/**
 * Runs before a page renders. (Next 16 renamed this file from `middleware.ts`
 * to `proxy.ts`; the export is `proxy` rather than `middleware`.)
 *
 * Because this app signs its own sessions, it can do more than the
 * frontend-only version: it verifies the JWT's signature and expiry, so it can
 * enforce roles before a page is ever rendered.
 *
 * It still is not the last line of defence. This does not run for route
 * handlers (see `config.matcher`), and a page could be reached by a path the
 * matcher misses, so pages and endpoints must call the guards in
 * `src/server/auth/guard.ts` regardless. Treat this as fast redirects.
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const session = await verifySessionToken(
    request.cookies.get(SESSION_COOKIE)?.value
  );

  if (matchesRoute(pathname, authRoutes)) {
    if (session) {
      return NextResponse.redirect(new URL(AFTER_LOGIN, request.url));
    }
    return NextResponse.next();
  }

  const roleRoute = Object.keys(roleRoutes).find(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (roleRoute) {
    if (!session) return redirectToSignIn(request, `${pathname}${search}`);
    if (!hasRole(session.role, roleRoutes[roleRoute] ?? [])) {
      return NextResponse.redirect(new URL(AFTER_LOGIN, request.url));
    }
    return NextResponse.next();
  }

  if (matchesRoute(pathname, protectedRoutes)) {
    if (!session) return redirectToSignIn(request, `${pathname}${search}`);
    return NextResponse.next();
  }

  // An expired or tampered cookie on a public page: clear it so the client
  // stops believing it is signed in.
  if (!session && request.cookies.has(SESSION_COOKIE)) {
    const response = NextResponse.next();
    response.cookies.delete(SESSION_COOKIE);
    return response;
  }

  return NextResponse.next();
}

function redirectToSignIn(request: NextRequest, next: string) {
  const signIn = new URL(SIGN_IN_PATH, request.url);
  signIn.searchParams.set('next', next);
  return NextResponse.redirect(signIn);
}

export const config = {
  // Route handlers are excluded: they authorise themselves through
  // `requireApiUser`, so running this for them would only cost latency.
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|opengraph-image|robots.txt|sitemap.xml).*)',
  ],
};
