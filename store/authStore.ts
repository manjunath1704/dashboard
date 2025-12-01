'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AuthState, User } from '@/types';

interface ExtendedAuthState extends AuthState {
  // Session management
  sessionTimeout: number | null;
  lastActivity: number | null;
  updateActivity: () => void;
  checkSessionTimeout: () => boolean;
  
  // User preferences
  rememberMe: boolean;
  setRememberMe: (remember: boolean) => void;
  
  // Error handling
  error: string | null;
  setError: (error: string | null) => void;
  clearError: () => void;
}

const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

export const useAuthStore = create<ExtendedAuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      sessionTimeout: null,
      lastActivity: null,
      rememberMe: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        
        try {
          const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || 'Login failed');
          }

          if (data.success && data.user) {
            set({
              user: data.user,
              isAuthenticated: true,
              isLoading: false,
              lastActivity: Date.now(),
              error: null,
            });
          }
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Login failed';
          set({ isLoading: false, error: errorMessage });
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });
        
        try {
          await fetch('/api/auth/logout', {
            method: 'POST',
          });

          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            lastActivity: null,
            sessionTimeout: null,
            error: null,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      setUser: (user: User | null) => {
        set({
          user,
          isAuthenticated: !!user,
          lastActivity: user ? Date.now() : null,
        });
      },

      checkAuth: async () => {
        set({ isLoading: true });
        
        try {
          const response = await fetch('/api/auth/me');
          
          if (response.ok) {
            const data = await response.json();
            set({
              user: data.user,
              isAuthenticated: true,
              isLoading: false,
              lastActivity: Date.now(),
            });
          } else {
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
              lastActivity: null,
            });
          }
        } catch (error) {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            lastActivity: null,
          });
        }
      },

      // Session management
      updateActivity: () => {
        set({ lastActivity: Date.now() });
      },

      checkSessionTimeout: () => {
        const { lastActivity, isAuthenticated } = get();
        if (!isAuthenticated || !lastActivity) return false;
        
        const timeSinceActivity = Date.now() - lastActivity;
        return timeSinceActivity > SESSION_TIMEOUT;
      },

      // User preferences
      setRememberMe: (remember) => {
        set({ rememberMe: remember });
      },

      // Error handling
      setError: (error) => {
        set({ error });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        lastActivity: state.lastActivity,
        rememberMe: state.rememberMe,
        // Don't persist: isLoading, error, sessionTimeout
      }),
    }
  )
);
