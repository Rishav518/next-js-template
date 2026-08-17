export const seoConfig = {
  indexedRoutes: ['/', '/about', '/contact', '/services'],

  noIndexRoutes: [
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/dashboard',
    '/admin',
    '/manager',
    '/profile',
    '/settings',
  ],
} as const;

export function isIndexableRoute(pathname: string): boolean {
  return seoConfig.indexedRoutes.some(
    (route) => route === pathname || pathname.startsWith(`${route}/`)
  );
}

export function isNoIndexRoute(pathname: string): boolean {
  return seoConfig.noIndexRoutes.some(
    (route) => route === pathname || pathname.startsWith(`${route}/`)
  );
}
