import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AdminStore {
  isAdmin: boolean;
  adminName: string | null;
  login: (user: string, pass: string) => boolean;
  logout: () => void;
}

export const useAdminStore = create<AdminStore>()(
  persist(
    (set) => ({
      isAdmin: false,
      adminName: null,
      login: (user, pass) => {
        const u = user.toUpperCase();
        const p = pass.toUpperCase();
        if ((u === 'ERIC' || u === 'LAURA') && p === 'ELENA27') {
          set({ isAdmin: true, adminName: u });
          return true;
        }
        return false;
      },
      logout: () => set({ isAdmin: false, adminName: null }),
    }),
    {
      name: 'admin-storage',
    }
  )
);
