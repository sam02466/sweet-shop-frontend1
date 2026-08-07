"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, Product } from "./types";

/** FR-03 Shopping Cart: add, remove, modify quantity, subtotal, grand total. */
interface CartState {
  lines: CartLine[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      addItem: (product, quantity = 1) => {
        const existing = get().lines.find((l) => l.product.id === product.id);
        if (existing) {
          const nextQty = Math.min(existing.quantity + quantity, product.stock || 99);
          set({
            lines: get().lines.map((l) =>
              l.product.id === product.id ? { ...l, quantity: nextQty } : l
            ),
          });
        } else {
          set({ lines: [...get().lines, { product, quantity }] });
        }
      },
      removeItem: (productId) => {
        set({ lines: get().lines.filter((l) => l.product.id !== productId) });
      },
      setQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set({
          lines: get().lines.map((l) =>
            l.product.id === productId ? { ...l, quantity } : l
          ),
        });
      },
      clear: () => set({ lines: [] }),
    }),
    { name: "sweet-shop-cart" }
  )
);

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

export function cartSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
}

/** Flat delivery charge — placeholder business rule for the mocked
 *  frontend; Task 2 owns the real pricing/shipping logic. */
export function deliveryChargeFor(subtotal: number, orderType: "DELIVERY" | "PICKUP") {
  if (orderType === "PICKUP") return 0;
  if (subtotal === 0) return 0;
  return subtotal >= 50000 ? 0 : 4000;
}
