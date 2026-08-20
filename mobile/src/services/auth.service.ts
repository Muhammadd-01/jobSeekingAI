// ============================================================
// Authentication Service
// Wraps Supabase Auth with typed methods and error handling
// ============================================================
import { supabase } from './supabase';
import type { LoginFormData, RegisterFormData } from '@/schemas/auth.schema';

export interface AuthError {
  message: string;
  code?: string;
}

export interface AuthResult<T = void> {
  data?: T;
  error?: AuthError;
}

class AuthService {
  /** Sign up with email and password */
  async signUp(data: RegisterFormData): Promise<AuthResult> {
    try {
      const { error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.fullName,
          },
        },
      });

      if (error) {
        return { error: { message: error.message, code: error.code } };
      }

      return {};
    } catch (err) {
      return {
        error: {
          message: 'An unexpected error occurred. Please try again.',
        },
      };
    }
  }

  /** Sign in with email and password */
  async signIn(data: LoginFormData): Promise<AuthResult> {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) {
        return { error: { message: error.message, code: error.code } };
      }

      return {};
    } catch (err) {
      return {
        error: {
          message: 'An unexpected error occurred. Please try again.',
        },
      };
    }
  }

  /** Send password reset email */
  async resetPassword(email: string): Promise<AuthResult> {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);

      if (error) {
        return { error: { message: error.message, code: error.code } };
      }

      return {};
    } catch (err) {
      return {
        error: {
          message: 'An unexpected error occurred. Please try again.',
        },
      };
    }
  }

  /** Sign out */
  async signOut(): Promise<AuthResult> {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        return { error: { message: error.message, code: error.code } };
      }

      return {};
    } catch (err) {
      return {
        error: {
          message: 'An unexpected error occurred. Please try again.',
        },
      };
    }
  }

  /** Get current session */
  async getSession() {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    return session;
  }

  /** Listen to auth state changes */
  onAuthStateChange(
    callback: (session: import('@supabase/supabase-js').Session | null) => void
  ) {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      callback(session);
    });

    return subscription;
  }
}

export const authService = new AuthService();
