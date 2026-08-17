import { UserRole } from '@/types/auth';

export const publicRoutes = ['/', '/about', '/contact', '/services'];

export const authRoutes = ['/login', '/register', '/forgot-password', '/reset-password'];

export const protectedRoutes = ['/dashboard', '/profile', '/settings'];

export const roleRoutes: Record<string, UserRole[]> = {
  '/admin': [UserRole.ADMIN],
  '/manager': [UserRole.MANAGER, UserRole.ADMIN],
};

export const DEFAULT_REDIRECT = '/dashboard';
export const AUTH_REDIRECT = '/login';
export const UNAUTHORIZED_REDIRECT = '/dashboard';

export const middlewareConfig = {
  publicRoutes,
  authRoutes,
  protectedRoutes,
  roleRoutes,
} as const;
