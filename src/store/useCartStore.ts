import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  variant: {
    color: string;
    size: string;
  };
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string, variant: { color: string, size: string }) => void;
  updateQuantity: (id: string, variant: { color: string, size: string }, quantity: number) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const existingItem = get().items.find(
          (i) => i.id === item.id && 
                  i.variant.color === item.variant.color && 
                  i.variant.size === item.variant.size
        );
        if (existingItem) {
          set({
            items: get().items.map((i) =>
              i === existingItem ? { ...i, quantity: i.quantity + item.quantity } : i
            ),
          });
        } else {
          set({ items: [...get().items, item] });
        }
      },
      removeItem: (id, variant) => {
        set({
          items: get().items.filter(
            (i) => !(i.id === id && i.variant.color === variant.color && i.variant.size === variant.size)
          ),
        });
      },
      updateQuantity: (id, variant, quantity) => {
        set({
          items: get().items.map((i) =>
            i.id === id && i.variant.color === variant.color && i.variant.size === variant.size
              ? { ...i, quantity: Math.max(1, quantity) }
              : i
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      total: () => get().items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    }),
    {
      name: 'cart-storage',
    }
  )
);
