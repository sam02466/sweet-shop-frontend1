"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout/Container";
import { CheckoutForm, type CheckoutFormValues } from "@/components/checkout/CheckoutForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { EmptyState } from "@/components/feedback/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { cartSubtotal, deliveryChargeFor, useCartStore } from "@/lib/cart-store";
import { useOrderStore } from "@/lib/order-store";
import type { Order, OrderItem, OrderType } from "@/lib/types";

function generateOrderId() {
  return `ord_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { show } = useToast();
  const [mounted, setMounted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderType, setOrderType] = useState<OrderType>("DELIVERY");
  const lines = useCartStore((s) => s.lines);
  const clearCart = useCartStore((s) => s.clear);
  const setLastOrder = useOrderStore((s) => s.setLastOrder);

  useEffect(() => setMounted(true), []);

  const subtotal = mounted ? cartSubtotal(lines) : 0;

  async function handleSubmit(values: CheckoutFormValues) {
    setSubmitting(true);
    const deliveryCharge = deliveryChargeFor(subtotal, values.orderType);
    const items: OrderItem[] = lines.map((line) => ({
      id: `item_${line.product.id}`,
      orderId: "",
      productId: line.product.id,
      productName: line.product.name,
      productArtVariant: line.product.artVariant,
      quantity: line.quantity,
      price: line.product.price,
      subtotal: line.product.price * line.quantity,
    }));
    const order: Order = {
      id: generateOrderId(),
      customerName: values.customerName,
      phone: values.phone,
      address: values.orderType === "DELIVERY" ? values.address ?? null : null,
      orderType: values.orderType,
      // Task 1 has no payment integration — this simulates a successful
      // payment so the confirmation flow can be reviewed end to end. Task
      // 2/4 replace this with a real Razorpay checkout + webhook.
      paymentStatus: "PAID",
      orderStatus: "CONFIRMED",
      subtotal,
      deliveryCharge,
      totalAmount: subtotal + deliveryCharge,
      items: items.map((it) => ({ ...it, orderId: "" })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      // Real backend generates this server-side (lib/qr.ts, random +
      // unguessable); a client-generated one is fine for the mocked demo
      // since nothing here needs to be cryptographically unpredictable.
      qrToken: `qrt_${Math.random().toString(36).slice(2, 10)}`,
      assignedAgent: null,
      deliveredAt: null,
    };

    await new Promise((r) => setTimeout(r, 700)); // simulated processing time

    setLastOrder(order);
    clearCart();
    show("Order placed!", "success");
    router.push(`/order-confirmation/${order.id}`);
  }

  if (!mounted) {
    return (
      <Section band="paper" className="pt-10 sm:pt-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <Skeleton className="h-96 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </Section>
    );
  }

  if (lines.length === 0) {
    return (
      <Section band="paper" className="pt-10 sm:pt-12">
        <EmptyState
          title="Nothing to check out"
          description="Your cart is empty — add a few things first."
          action={
            <Link href="/products">
              <Button>Browse products</Button>
            </Link>
          }
        />
      </Section>
    );
  }

  return (
    <Section band="paper" className="pt-10 sm:pt-12">
      <SectionHeader title="Checkout" />
      <div className="grid gap-8 lg:grid-cols-2">
        <CheckoutForm onSubmit={handleSubmit} onOrderTypeChange={setOrderType} submitting={submitting} />
        <OrderSummary
          lines={lines}
          subtotal={subtotal}
          deliveryCharge={deliveryChargeFor(subtotal, orderType)}
        />
      </div>
    </Section>
  );
}
