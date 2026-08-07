"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout/Container";
import { CartItem } from "@/components/cart/CartItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import { cartSubtotal, deliveryChargeFor, useCartStore } from "@/lib/cart-store";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const lines = useCartStore((s) => s.lines);
  useEffect(() => setMounted(true), []);

  const subtotal = mounted ? cartSubtotal(lines) : 0;
  const deliveryCharge = mounted ? deliveryChargeFor(subtotal, "DELIVERY") : 0;
  const hasOutOfStockItem = mounted && lines.some((l) => l.quantity > l.product.stock || !l.product.isAvailable);

  return (
    <Section band="paper" className="pt-10 sm:pt-12">
      <SectionHeader title="Your cart" />

      {!mounted ? (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
          <Skeleton className="h-56 w-full" />
        </div>
      ) : lines.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          description="Add something sweet from the counter to get started."
          action={
            <Link href="/products">
              <Button>Browse products</Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="rounded-lg border border-paper-line bg-paper px-5 lg:col-span-2">
            {lines.map((line) => (
              <CartItem key={line.product.id} line={line} />
            ))}
          </div>
          <div className="space-y-4">
            <CartSummary subtotal={subtotal} deliveryCharge={deliveryCharge} />
            {hasOutOfStockItem && (
              <p className="rounded-md bg-danger-tint px-3 py-2.5 text-sm text-danger">
                One or more items exceed available stock — adjust quantities before checking out.
              </p>
            )}
            <Link href="/checkout" aria-disabled={hasOutOfStockItem}>
              <Button fullWidth size="lg" disabled={hasOutOfStockItem}>
                Proceed to checkout
              </Button>
            </Link>
          </div>
        </div>
      )}
    </Section>
  );
}
