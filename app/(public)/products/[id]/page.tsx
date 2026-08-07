"use client";

import { useState } from "react";
import Link from "next/link";
import { Section } from "@/components/layout/Container";
import { ProductArt } from "@/components/product/ProductArt";
import { ProductGrid } from "@/components/product/ProductGrid";
import { CATEGORY_LABEL } from "@/components/product/ProductCard";
import { QuantitySelector } from "@/components/cart/QuantitySelector";
import { Button } from "@/components/ui/Button";
import { StockBadge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/feedback/EmptyState";
import { useCartStore } from "@/lib/cart-store";
import { useToast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/utils";
import { MOCK_PRODUCTS, getProductById } from "@/lib/mock-data";

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);
  const addItem = useCartStore((s) => s.addItem);
  const { show } = useToast();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <Section band="paper" className="pt-10 sm:pt-12">
        <EmptyState
          title="Product not found"
          description="It may have been removed from the catalog."
          action={
            <Link href="/products">
              <Button>Browse products</Button>
            </Link>
          }
        />
      </Section>
    );
  }

  const outOfStock = !product.isAvailable || product.stock <= 0;
  const related = MOCK_PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  function handleAdd() {
    addItem(product, quantity);
    show(`Added ${quantity} × ${product.name} to cart`, "success");
    setQuantity(1);
  }

  return (
    <>
      <Section band="paper" className="pt-8 sm:pt-10">
        <Link href="/products" className="mb-6 inline-block text-sm font-semibold text-maroon hover:underline">
          ← Back to products
        </Link>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative overflow-hidden rounded-lg">
            <ProductArt variant={product.artVariant} className="w-full" />
            <span className="absolute left-4 top-4">
              <StockBadge stock={product.stock} isAvailable={product.isAvailable} />
            </span>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gold-dark">
              {CATEGORY_LABEL[product.category]}
            </p>
            <h1 className="mt-1 text-display-lg">{product.name}</h1>
            <p className="mt-3 font-mono text-2xl font-semibold text-ink">{formatPrice(product.price)}</p>

            {product.description && <p className="mt-4 text-ink-soft">{product.description}</p>}

            <div className="mt-6 flex items-center gap-4">
              <QuantitySelector quantity={quantity} onChange={setQuantity} max={product.stock || 1} />
              <Button size="lg" onClick={handleAdd} disabled={outOfStock} className="flex-1">
                {outOfStock ? "Sold out" : "Add to cart"}
              </Button>
            </div>

            {product.stock > 0 && product.stock <= 5 && !outOfStock && (
              <p className="mt-3 text-sm text-warning-dark">Only {product.stock} left — order soon.</p>
            )}
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section band="paper-deep">
          <h2 className="mb-6 text-display-sm">You might also like</h2>
          <ProductGrid products={related} />
        </Section>
      )}
    </>
  );
}
