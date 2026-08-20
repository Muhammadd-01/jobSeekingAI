// ============================================================
// UI Zustand Store
// Manages client-side UI state (theme, modals, etc.)
// ============================================================
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark' | 'system';

interface UIState {
  themeMode: ThemeMode;
  isFilterSheetOpen: boolean;
  hasSeenOnboarding: boolean;

  setThemeMode: (mode: ThemeMode) => void;
  setFilterSheetOpen: (open: boolean) => void;
  setHasSeenOnboarding: (seen: boolean) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      themeMode: 'dark',
      isFilterSheetOpen: false,
      hasSeenOnboarding: false,

      setThemeMode: (themeMode) => set({ themeMode }),
      setFilterSheetOpen: (isFilterSheetOpen) => set({ isFilterSheetOpen }),
      setHasSeenOnboarding: (hasSeenOnboarding) => set({ hasSeenOnboarding }),
    }),
    {
      name: 'ui-preferences',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        themeMode: state.themeMode,
        hasSeenOnboarding: state.hasSeenOnboarding,
      }),
    }
  )
);
