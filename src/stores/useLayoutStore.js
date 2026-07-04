import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useLayoutStore = create(
  persist(
    (set, get) => ({
      sidebarCollapsed: false,

      toggleSidebar: () => set({ sidebarCollapsed: !get().sidebarCollapsed }),

      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
    }),
    {
      name: 'app-layout-storage',
      partialize: (state) => ({ sidebarCollapsed: state.sidebarCollapsed }),
    },
  ),
);
