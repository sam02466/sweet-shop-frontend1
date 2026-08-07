"use client";

import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/lib/cart-store";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { StockBadge } from "@/components/ui/Badge";
import { ProductArt } from "./ProductArt";

export const CATEGORY_LABEL: Record<Product["category"], string> = {
  SWEETS: "Sweets",
  NAMKEEN: "Namkeen",
  SNACKS: "Snacks",
  SEASONAL: "Seasonal",
};

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const { show } = useToast();
  const outOfStock = !product.isAvailable || product.stock <= 0;

  function handleAdd() {
    addItem(product, 1);
    show(`Added ${product.name} to cart`, "success");
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-paper-line bg-paper shadow-card transition-shadow hover:shadow-raised">
      <Link href={`/products/${product.id}`} className="relative block">
        <ProductArt variant={product.artVariant} className="transition-transform group-hover:scale-105" />
        <span className="absolute left-3 top-3">
          <StockBadge stock={product.stock} isAvailable={product.isAvailable} />
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <Link href={`/products/${product.id}`} className="block">
          <p className="text-xs font-semibold uppercase tracking-wide text-gold-dark">
            {CATEGORY_LABEL[product.category]}
          </p>
          <h3 className="font-display text-lg leading-snug text-ink hover:underline">{product.name}</h3>
        </Link>
        {product.description && (
          <p className="line-clamp-2 text-sm text-ink-faint">{product.description}</p>
        )}
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="font-mono text-base font-semibold text-ink">{formatPrice(product.price)}</span>
          <Button size="sm" onClick={handleAdd} disabled={outOfStock}>
            {outOfStock ? "Sold out" : "Add to cart"}
          </Button>
        </div>
      </div>
    </div>
  );
}
