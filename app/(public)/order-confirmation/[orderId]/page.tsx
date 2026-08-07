"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Section } from "@/components/layout/Container";
import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorState } from "@/components/feedback/ErrorState";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import { OrderStatusBadge } from "@/components/ui/Badge";
import { OrderQrCode } from "@/components/agent/OrderQrCode";
import { formatDate, formatPrice } from "@/lib/utils";
import { useOrderStore } from "@/lib/order-store";
import { fetchOrder } from "@/lib/api-client";
import type { Order } from "@/lib/types";

const POLL_INTERVAL_MS = 20_000;
const TERMINAL_STATUSES = new Set(["DELIVERED", "CANCELLED"]);

type LoadState = "loading" | "ready" | "not-found";

/**
 * Real order tracking: fetches GET /api/orders/{id} from the backend
 * (lib/api-client.ts — first genuine cross-package call in this
 * package) and polls it while the order is still active, so this page
 * reflects the actual current status if revisited later or opened on a
 * different device — not just a one-time snapshot of what checkout
 * simulated. Falls back to the mocked session-stored order only if the
 * backend is unreachable, so the page still works for a pure
 * frontend-only demo with no backend running.
 */
export default function OrderConfirmationPage({ params }: { params: { orderId: string } }) {
  const [mounted, setMounted] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [usingFallback, setUsingFallback] = useState(false);
  const lastOrder = useOrderStore((s) => s.lastOrder);
  const lastOrderRef = useRef(lastOrder);
  lastOrderRef.current = lastOrder;

  const load = useCallback(async (isInitial: boolean) => {
    const live = await fetchOrder(params.orderId);
    if (live) {
      setOrder(live);
      setUsingFallback(false);
      setLoadState("ready");
      return;
    }

    if (!isInitial) return; // a failed poll keeps showing the last known-good data

    const fallback = lastOrderRef.current?.id === params.orderId ? lastOrderRef.current : null;
    if (fallback) {
      setOrder(fallback);
      setUsingFallback(true);
      setLoadState("ready");
    } else {
      setLoadState("not-found");
    }
  }, [params.orderId]);

  useEffect(() => {
    setMounted(true);
    load(true);
  }, [load]);

  useEffect(() => {
    if (!order || usingFallback || TERMINAL_STATUSES.has(order.orderStatus)) return;
    const interval = setInterval(() => load(false), POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [order, usingFallback, load]);

  if (!mounted || loadState === "loading") {
    return (
      <Section band="paper" className="pt-10 sm:pt-12">
        <Skeleton className="mx-auto h-96 w-full max-w-lg" />
      </Section>
    );
  }

  if (loadState === "not-found" || !order) {
    return (
      <Section band="paper" className="pt-10 sm:pt-12">
        <EmptyState
          title="We can't find that order"
          description="Double-check the order ID, or ask the shop to confirm your order was placed."
          action={
            <Link href="/track">
              <Button>Look up an order</Button>
            </Link>
          }
        />
      </Section>
    );
  }

  return (
    <Section band="paper" className="pt-10 sm:pt-12">
      <div className="mx-auto max-w-lg">
        <div className="mb-6 text-center">
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none" className="mx-auto mb-3" aria-hidden="true">
            <circle cx="26" cy="26" r="24" fill="#E4EFDF" />
            <path d="M16 27l7 7 13-15" stroke="#3F7D4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h1 className="text-display-md">Order placed!</h1>
          <p className="mt-1 text-ink-soft">We'll have it ready soon.</p>
        </div>

        {usingFallback && (
          <ErrorState
            title="Showing your last known order details"
            description="Couldn't reach the shop's server just now, so this may not reflect the very latest status. Refresh to try again."
            retryLabel="Refresh"
            onRetry={() => load(true)}
          />
        )}

        {/* Counter token — perforated edge on the right, like the paper
            chit handed over when you order sweets by weight. */}
        <div className="stub-edge-right mt-4 overflow-hidden rounded-lg border border-paper-line bg-paper-deep">
          <div className="flex items-center justify-between border-b border-dashed border-paper-line px-5 py-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Order</p>
              <p className="font-mono text-lg font-semibold text-ink">{order.id}</p>
            </div>
            <OrderStatusBadge status={order.orderStatus} />
          </div>

          <div className="space-y-2.5 px-5 py-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-ink-soft">
                  {item.productName} <span className="text-ink-faint">× {item.quantity}</span>
                </span>
                <span className="font-mono">{formatPrice(item.subtotal)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 border-t border-dashed border-paper-line px-5 py-4 text-sm">
            <div className="flex justify-between text-ink-soft">
              <span>Subtotal</span>
              <span className="font-mono">{formatPrice(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-ink-soft">
              <span>Delivery</span>
              <span className="font-mono">{order.deliveryCharge === 0 ? "Free" : formatPrice(order.deliveryCharge)}</span>
            </div>
            <div className="flex justify-between pt-1.5 font-semibold text-ink">
              <span>Total</span>
              <span className="font-mono">{formatPrice(order.totalAmount)}</span>
            </div>
          </div>

          <div className="space-y-1 border-t border-dashed border-paper-line px-5 py-4 text-sm text-ink-soft">
            <p>
              <span className="font-semibold text-ink">{order.customerName}</span> · {order.phone}
            </p>
            <p>{order.orderType === "DELIVERY" ? order.address : "Pickup from the shop"}</p>
            <p className="text-xs text-ink-faint">{formatDate(order.createdAt)}</p>
          </div>
        </div>

        {!usingFallback && !TERMINAL_STATUSES.has(order.orderStatus) && (
          <p className="mt-3 text-center text-xs text-ink-faint">
            This page updates automatically — no need to refresh.
          </p>
        )}

        <div className="mt-6 flex flex-col items-center gap-3">
          <OrderQrCode order={order} />
          {order.assignedAgent && (
            <p className="text-sm text-ink-soft">
              Your delivery agent: <span className="font-semibold text-ink">{order.assignedAgent.name}</span>
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-center">
          <Link href="/products">
            <Button variant="secondary">Order something else</Button>
          </Link>
        </div>
      </div>
    </Section>
  );
}
