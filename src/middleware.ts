import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import {
  publicRoutes,
  authRoutes,
  protectedRoutes,
  roleRoutes,
  DEFAULT_REDIRECT,
  AUTH_REDIRECT,
  UNAUTHORIZED_REDIRECT,
} from '@/config/middleware';
import type { UserRole } from '@/types/auth';

const PUBLIC_FILE_REGEX = /\.(?!html$).*(?:js|css|svg|png|jpg|jpeg|gif|webp|ico|bmp|woff|woff2|ttf|eot|otf|mp4|webm|mp3|wav|txt|xml|json|map)$/i;

function isPublicFile(pathname: string): boolean {
  return PUBLIC_FILE_REGEX.test(pathname);
}

function isInternalRoute(pathname: string): boolean {
  return pathname.startsWith('/_next') || pathname.startsWith('/api');
}

function matchRoute(pathname: string, routes: readonly string[]): boolean {
  return routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

function matchRoleRoute(pathname: string): { route: string; roles: UserRole[] } | null {
  for (const [route, roles] of Object.entries(roleRoutes)) {
    if (pathname === route || pathname.startsWith(`${route}/`)) {
      return { route, roles };
    }
  }
  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isInternalRoute(pathname) || isPublicFile(pathname) || pathname === '/favicon.ico') {
    return NextResponse.next();
  }

  const token = request.cookies.get('auth-token')?.value;
  const roleCookie = request.cookies.get('auth-role')?.value as UserRole | undefined;
  const isAuthenticated = Boolean(token);

  if (matchRoute(pathname, authRoutes)) {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL(DEFAULT_REDIRECT, request.url));
    }
    return NextResponse.next();
  }

  const roleRoute = matchRoleRoute(pathname);
  if (roleRoute) {
    if (!isAuthenticated) {
      const loginUrl = new URL(AUTH_REDIRECT, request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (roleCookie && !roleRoute.roles.includes(roleCookie)) {
      return NextResponse.redirect(new URL(UNAUTHORIZED_REDIRECT, request.url));
    }
    return NextResponse.next();
  }

  if (matchRoute(pathname, protectedRoutes)) {
    if (!isAuthenticated) {
      const loginUrl = new URL(AUTH_REDIRECT, request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (matchRoute(pathname, publicRoutes)) {
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
