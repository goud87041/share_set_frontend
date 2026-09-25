'use client';

import { create } from 'zustand';
import type { User } from '@/lib/api/auth.api';
import { getAccessToken, getRefreshToken, setTokens, clearTokens } from '@/lib/api/client';
import { getProfile } from '@/lib/api/users.api';

/* ─── Cookie Helpers (for middleware route protection) ── */

function setAuthCookie() {
  if (typeof document !== 'undefined') {
    document.cookie = 'auth_session=1; path=/; max-age=2592000; SameSite=Lax';
  }
}

function clearAuthCookie() {
  if (typeof document !== 'undefined') {
    document.cookie = 'auth_session=; path=/; max-age=0';
  }
}

/* ─── Types ─────────────────────────────────────────── */

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isHydrated: boolean;

  /* Actions */
  login: (user: User, accessToken: string, refreshToken: string) => void;
  logout: () => void;
  setUser: (user: User) => void;
  refreshSession: () => Promise<void>;
  hydrateFromStorage: () => Promise<void>;
}

/* ─── Auth Store ────────────────────────────────────── */

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: true,
  isHydrated: false,

  /**
   * Complete login: store user + tokens, persist to localStorage
   */
  login: (user, accessToken, refreshToken) => {
    setTokens(accessToken, refreshToken);
    setAuthCookie();
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_user', JSON.stringify(user));
    }
    set({
      user,
      accessToken,
      isAuthenticated: true,
      isLoading: false,
      isHydrated: true,
    });
  },

  /**
   * Logout: clear everything and redirect
   */
  logout: () => {
    clearTokens();
    clearAuthCookie();
    set({
      user: null,
      accessToken: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },

  /**
   * Update user data without re-authenticating
   */
  setUser: (user) => set({ user }),

  /**
   * Re-fetch user profile from backend
   */
  refreshSession: async () => {
    try {
      const user = await getProfile();
      set({ user });
    } catch {
      // If profile fetch fails, logout
      get().logout();
    }
  },

  /**
   * Hydrate auth state from localStorage on app mount.
   * Attempts to restore cached user, then verifies with the backend.
   */
  hydrateFromStorage: async () => {
    if (get().isHydrated) return;

    const token = getAccessToken();
    const refreshTokenVal = getRefreshToken();

    if (!token || !refreshTokenVal) {
      set({ isLoading: false, isHydrated: true });
      return;
    }

    // Try restoring cached user immediately for fast UI
    try {
      const cachedUser = typeof window !== 'undefined'
        ? localStorage.getItem('auth_user')
        : null;
      if (cachedUser) {
        set({
          user: JSON.parse(cachedUser),
          accessToken: token,
          isAuthenticated: true,
        });
      }
    } catch {
      // Ignore parse errors
    }

    // Verify with backend
    try {
      const user = await getProfile();
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_user', JSON.stringify(user));
      }
      set({
        user,
        accessToken: token,
        isAuthenticated: true,
        isLoading: false,
        isHydrated: true,
      });
    } catch {
      // If backend call fails but we have cached credentials, keep the user logged in
      const cached = typeof window !== 'undefined' ? localStorage.getItem('auth_user') : null;
      if (cached) {
        try {
          const user = JSON.parse(cached);
          set({
            user,
            accessToken: token,
            isAuthenticated: true,
            isLoading: false,
            isHydrated: true,
          });
          return;
        } catch {}
      }
      clearTokens();
      clearAuthCookie();
      set({
        user: null,
        accessToken: null,
        isAuthenticated: false,
        isLoading: false,
        isHydrated: true,
      });
    }
  },
}));
