"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Order } from "./types";

/**
 * Holds the most recently placed order so /order-confirmation/[orderId]
 * has something to render. This is a Task 1 (Frontend) stand-in for what
 * will become a real GET /api/orders/{id} call once Task 2/4 land — see
 * README.md. Session-scoped on purpose: a placed order shouldn't linger
 * across browser sessions the way the cart does.
 */
interface OrderState {
  lastOrder: Order | null;
  setLastOrder: (order: Order) => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      lastOrder: null,
      setLastOrder: (order) => set({ lastOrder: order }),
    }),
    {
      name: "sweet-shop-last-order",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
