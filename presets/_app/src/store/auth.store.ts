import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User } from '@/types/auth';

interface AuthState {
  user: User | null;
  /** `false` until the persisted state has been read on the client. */
  hydrated: boolean;
  setUser: (user: User | null) => void;
  clear: () => void;
}

/**
 * Who is signed in, cached for instant renders on reload.
 *
 * The token is deliberately *not* stored here. It lives in an httpOnly cookie
 * that JavaScript cannot read, which is what keeps it out of reach of XSS.
 * This store holds display data only — the server remains the authority.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      hydrated: false,
      setUser: (user) => set({ user }),
      clear: () => set({ user: null }),
    }),
    {
      name: 'auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }),
      onRehydrateStorage: () => (state) => {
        state?.setUser(state.user ?? null);
        useAuthStore.setState({ hydrated: true });
      },
    }
  )
);

export const selectUser = (state: AuthState) => state.user;
export const selectIsAuthenticated = (state: AuthState) => state.user !== null;
