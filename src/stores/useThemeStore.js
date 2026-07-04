import { create } from 'zustand';
import { persist } from 'zustand/middleware';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

function getStoredTheme() {
  try {
    const stored = localStorage.getItem('app-theme-storage');
    if (!stored) return 'light';
    return JSON.parse(stored)?.state?.theme || 'light';
  } catch {
    return 'light';
  }
}

applyTheme(getStoredTheme());

export const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: 'light',

      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },

      toggleTheme: () => {
        const next = get().theme === 'light' ? 'dark' : 'light';
        get().setTheme(next);
      },
    }),
    {
      name: 'app-theme-storage',
      onRehydrateStorage: () => (state) => {
        if (state?.theme) {
          applyTheme(state.theme);
        }
      },
    },
  ),
);

applyTheme(getStoredTheme());
