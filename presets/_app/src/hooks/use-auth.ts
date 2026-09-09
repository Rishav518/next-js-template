'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';
import type { LoginInput, RegisterInput } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import { routes } from '@/config/routes';
import { hasRole } from '@/types/auth';
import type { UserRole } from '@/types/auth';

const sessionKey = ['auth', 'session'] as const;

/**
 * The one hook components use for authentication. It keeps the server session
 * (source of truth) and the Zustand cache (instant first paint) in step.
 */
export function useAuth() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const cachedUser = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clear);

  const session = useQuery({
    queryKey: sessionKey,
    queryFn: async () => {
      const user = await authService.me();
      setUser(user);
      return user;
    },
    // Show the cached user immediately, then reconcile with the server.
    initialData: cachedUser,
    staleTime: 30_000,
  });

  const login = useMutation({
    mutationFn: (input: LoginInput) => authService.login(input),
    onSuccess: async ({ user }) => {
      setUser(user);
      queryClient.setQueryData(sessionKey, user);
      router.replace(routes.dashboard);
    },
  });

  const register = useMutation({
    mutationFn: (input: RegisterInput) => authService.register(input),
    onSuccess: async ({ user }) => {
      setUser(user);
      queryClient.setQueryData(sessionKey, user);
      router.replace(routes.dashboard);
    },
  });

  const logout = useMutation({
    mutationFn: () => authService.logout(),
    // Sign out locally even if the network call fails — the cookie is
    // already unusable from the user's point of view.
    onSettled: () => {
      clearUser();
      queryClient.clear();
      router.replace(routes.login);
    },
  });

  const user = session.data ?? null;

  return {
    user,
    isAuthenticated: user !== null,
    isLoading: session.isPending,
    can: (...required: UserRole[]) => hasRole(user?.role, required),
    login,
    register,
    logout,
  };
}
