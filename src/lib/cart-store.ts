import { useSyncExternalStore } from "react";
import type { Product } from "./products";

export type CartItem = {
  id: string;
  product: Product;
  size: string;
  qty: number;
};

type CartState = {
  items: CartItem[];
  open: boolean;
};

let state: CartState = { items: [], open: false };
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());

export const cart = {
  get: () => state,
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  add(product: Product, size: string, qty = 1) {
    const id = `${product.id}-${size}`;
    const existing = state.items.find((i) => i.id === id);
    state = {
      ...state,
      open: true,
      items: existing
        ? state.items.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
        : [...state.items, { id, product, size, qty }],
    };
    emit();
  },
  remove(id: string) {
    state = { ...state, items: state.items.filter((i) => i.id !== id) };
    emit();
  },
  setQty(id: string, qty: number) {
    state = {
      ...state,
      items: state.items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)),
    };
    emit();
  },
  setOpen(open: boolean) {
    state = { ...state, open };
    emit();
  },
};

export function useCart() {
  return useSyncExternalStore(
    cart.subscribe,
    cart.get,
    cart.get,
  );
}
