import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { menuItems as defaultMenuItems } from '@/lib/data';
import type { MenuItem } from '@/lib/data';

interface AdminState {
  // Menu CRUD
  menuItems: MenuItem[];
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => void;
  addMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  toggleItemAvailability: (id: string) => void;
  getAvailableItems: () => MenuItem[];

  // Tables
  availableTables: number[];
  toggleTable: (tableNum: number) => void;
  isTableAvailable: (tableNum: number) => boolean;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      // Menu
      menuItems: defaultMenuItems,
      updateMenuItem: (id, updates) =>
        set((state) => ({
          menuItems: state.menuItems.map((item) =>
            item.id === id ? { ...item, ...updates } : item
          ),
        })),
      addMenuItem: (item) =>
        set((state) => ({
          menuItems: [...state.menuItems, item],
        })),
      deleteMenuItem: (id) =>
        set((state) => ({
          menuItems: state.menuItems.filter((item) => item.id !== id),
        })),
      toggleItemAvailability: (id) =>
        set((state) => ({
          menuItems: state.menuItems.map((item) =>
            item.id === id ? { ...item, badge: item.badge === 'غير متاح' ? undefined : 'غير متاح' } : item
          ),
        })),
      getAvailableItems: () => get().menuItems.filter((item) => item.badge !== 'غير متاح'),

      // Tables - all available by default
      availableTables: Array.from({ length: 15 }, (_, i) => i + 1),
      toggleTable: (tableNum) =>
        set((state) => ({
          availableTables: state.availableTables.includes(tableNum)
            ? state.availableTables.filter((t) => t !== tableNum)
            : [...state.availableTables, tableNum],
        })),
      isTableAvailable: (tableNum) => get().availableTables.includes(tableNum),
    }),
    {
      name: 'familia-admin-storage',
      partialize: (state) => ({
        menuItems: state.menuItems,
        availableTables: state.availableTables,
      }),
    }
  )
);
