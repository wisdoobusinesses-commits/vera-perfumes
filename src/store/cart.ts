import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, BottleSize } from '@/lib/types';

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'key'>) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clear: () => void;
  count: () => number;
  total: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const key = `${item.fragranceId}-${item.size}`;
        set((s) => {
          const existing = s.items.find((i) => i.key === key);
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.key === key ? { ...i, quantity: Math.min(99, i.quantity + item.quantity) } : i
              ),
            };
          }
          return { items: [...s.items, { ...item, key }] };
        });
      },
      removeItem: (key) => set((s) => ({ items: s.items.filter((i) => i.key !== key) })),
      updateQuantity: (key, quantity) =>
        set((s) => ({
          items: s.items
            .map((i) => (i.key === key ? { ...i, quantity: Math.max(0, Math.min(99, quantity)) } : i))
            .filter((i) => i.quantity > 0),
        })),
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((a, i) => a + i.quantity, 0),
      total: () => get().items.reduce((a, i) => a + i.quantity * i.unitPrice, 0),
    }),
    { name: 'vera-cart-v1' }
  )
);
