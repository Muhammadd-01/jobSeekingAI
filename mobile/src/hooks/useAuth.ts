// ============================================================
// useAuth Hook
// Provides auth state, session management, and auth methods
// ============================================================
import { useEffect } from 'react';
import { AppState } from 'react-native';
import { useAuthStore } from '@/stores/auth.store';
import { authService } from '@/services/auth.service';
import { supabase } from '@/services/supabase';

export function useAuth() {
  const {
    session,
    user,
    isLoading,
    isInitialized,
    setSession,
    setLoading,
    setInitialized,
  } = useAuthStore();

  useEffect(() => {
    // Get initial session
    authService.getSession().then((session) => {
      setSession(session);
      setInitialized(true);
    });

    // Listen for auth changes
    const subscription = authService.onAuthStateChange((session) => {
      setSession(session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [setSession, setInitialized]);

  // Handle app state changes for token refresh
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        supabase.auth.startAutoRefresh();
      } else {
        supabase.auth.stopAutoRefresh();
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return {
    session,
    user,
    isLoading,
    isInitialized,
    isAuthenticated: !!session,
    signIn: authService.signIn.bind(authService),
    signUp: authService.signUp.bind(authService),
    signOut: authService.signOut.bind(authService),
    resetPassword: authService.resetPassword.bind(authService),
  };
}
