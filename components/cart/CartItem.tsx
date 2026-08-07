"use client";

import type { CartLine } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/lib/cart-store";
import { ProductArt } from "@/components/product/ProductArt";
import { QuantitySelector } from "./QuantitySelector";

export function CartItem({ line }: { line: CartLine }) {
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const { product, quantity } = line;

  return (
    <div className="flex gap-4 border-b border-paper-line py-4 last:border-0">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md">
        <ProductArt variant={product.artVariant} />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-base leading-snug text-ink">{product.name}</p>
            <p className="font-mono text-sm text-ink-faint">{formatPrice(product.price)} each</p>
          </div>
          <button
            onClick={() => removeItem(product.id)}
            aria-label={`Remove ${product.name} from cart`}
            className="tap-target -m-2 shrink-0 rounded-full p-2 text-ink-faint hover:bg-danger-tint hover:text-danger"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 4h12M6.5 4V2.5a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1V4M3.5 4l.6 9a1 1 0 0 0 1 .9h5.8a1 1 0 0 0 1-.9l.6-9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-between">
          <QuantitySelector
            quantity={quantity}
            max={product.stock}
            onChange={(next) => setQuantity(product.id, next)}
            size="sm"
          />
          <span className="font-mono text-sm font-semibold text-ink">
            {formatPrice(product.price * quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
