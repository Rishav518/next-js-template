import type { UserRole } from '@/types/auth';

export const routes = {
  home: '/',
  login: '/login',
  register: '/register',
  dashboard: '/dashboard',
  settings: '/settings',
  admin: '/admin',
  /** The component gallery. Delete with the showcase when you drop it. */
  components: '/components',
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];

/** Reachable without a session. */
export const publicRoutes: readonly string[] = [routes.home];

/** Sign-in pages: redirect away when a session already exists. */
export const authRoutes: readonly string[] = [routes.login, routes.register];

/** Require a session. */
export const protectedRoutes: readonly string[] = [
  routes.dashboard,
  routes.settings,
];

/** Require a session *and* one of the listed roles. */
export const roleRoutes: Record<string, readonly UserRole[]> = {
  [routes.admin]: ['admin'],
};

export const AFTER_LOGIN = routes.dashboard;
export const AFTER_LOGOUT = routes.login;
export const SIGN_IN_PATH = routes.login;

/** Prefix match, so `/dashboard/settings` matches `/dashboard`. */
export function matchesRoute(
  pathname: string,
  candidates: readonly string[]
): boolean {
  return candidates.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}
