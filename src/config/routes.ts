export const routes = {
  home: '/',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  dashboard: '/dashboard',
  profile: '/profile',
  admin: '/admin',
  manager: '/manager',
  notFound: '/404',
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];
