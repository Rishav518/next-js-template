import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { UserRole } from '@/types/auth';

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  role: UserRole;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  setUser: (user: AuthUser | null) => void;
  setToken: (token: string | null) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      setUser: (user) =>
        set((state) => ({
          user,
          isAuthenticated: Boolean(user && state.token),
        })),
      setToken: (token) =>
        set((state) => ({
          token,
          isAuthenticated: Boolean(token && state.user),
        })),
      setLoading: (loading) => set({ loading }),
      reset: () =>
        set({ user: null, token: null, isAuthenticated: false, loading: false }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
