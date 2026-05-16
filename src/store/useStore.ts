import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  category: string;
}

export type OrderType = 'indoor' | 'takeaway' | 'delivery';
export type AppTheme = 'gourmet' | 'aqua';

interface AppState {
  // Theme
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  toggleTheme: () => void;

  // Cart
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, delta: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;

  // Order
  orderType: OrderType | null;
  selectedTable: number | null;
  setOrderType: (type: OrderType | null) => void;
  setSelectedTable: (table: number | null) => void;

  // Admin
  isAdmin: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Theme
      theme: 'gourmet',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'gourmet' ? 'aqua' : 'gourmet' })),

      // Cart
      items: [],
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.id === item.id && i.size === item.size
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === item.id && i.size === item.size
                  ? { ...i, quantity: i.quantity + (item.quantity || 1) }
                  : i
              ),
            };
          }
          return { items: [...state.items, { ...item, quantity: item.quantity || 1 }] };
        }),
      removeItem: (id, size) =>
        set((state) => ({
          items: state.items.filter((i) => !(i.id === id && i.size === size)),
        })),
      updateQuantity: (id, size, delta) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              i.id === id && i.size === size ? { ...i, quantity: i.quantity + delta } : i
            )
            .filter((i) => i.quantity > 0),
        })),
      clearCart: () => set({ items: [] }),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

      // Order
      orderType: null,
      selectedTable: null,
      setOrderType: (type) => set({ orderType: type, selectedTable: type === 'indoor' ? null : get().selectedTable }),
      setSelectedTable: (table) => set({ selectedTable: table }),

      // Admin
      isAdmin: false,
      login: (password) => {
        if (password === 'admin123') {
          set({ isAdmin: true });
          return true;
        }
        return false;
      },
      logout: () => set({ isAdmin: false }),
    }),
    {
      name: 'familia-hub-storage',
      partialize: (state) => ({
        theme: state.theme,
        items: state.items,
        orderType: state.orderType,
        selectedTable: state.selectedTable,
      }),
    }
  )
);
