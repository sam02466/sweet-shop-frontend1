"use client";

import { useState } from "react";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout/Container";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { EmptyState } from "@/components/feedback/EmptyState";
import { ErrorState } from "@/components/feedback/ErrorState";
import { OrderStatusBadge } from "@/components/ui/Badge";
import { formatDate, formatPrice, isValidIndianPhone } from "@/lib/utils";
import { fetchOrdersByPhone } from "@/lib/api-client";
import type { Order } from "@/lib/types";

type SearchState = "idle" | "loading" | "error" | "results";

export default function OrderHistoryPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [state, setState] = useState<SearchState>("idle");
  const [orders, setOrders] = useState<Order[]>([]);

  async function runSearch() {
    if (!isValidIndianPhone(phone)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    setError(null);
    setState("loading");

    const result = await fetchOrdersByPhone(phone);
    if (result === null) {
      setState("error");
    } else {
      setOrders(result);
      setState("results");
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runSearch();
  }

  return (
    <Section band="paper" className="pt-10 sm:pt-12">
      <SectionHeader
        title="Order history"
        subtitle="Enter the mobile number you used when ordering to see everything you've bought."
      />

      <Card className="mx-auto mb-8 max-w-sm">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            label="Mobile number"
            type="tel"
            inputMode="numeric"
            placeholder="98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            error={error ?? undefined}
          />
          <Button type="submit" fullWidth loading={state === "loading"}>
            Find my orders
          </Button>
        </form>
      </Card>

      {state === "error" && (
        <ErrorState
          title="Couldn't load your orders"
          description="The shop's server didn't respond. Please try again in a moment."
          onRetry={runSearch}
        />
      )}

      {state === "results" && orders.length === 0 && (
        <EmptyState
          title="No orders found"
          description="We couldn't find any orders placed with that number."
        />
      )}

      {state === "results" && orders.length > 0 && (
        <div className="mx-auto max-w-2xl space-y-3">
          {orders.map((order) => (
            <Link key={order.id} href={`/order-confirmation/${order.id}`}>
              <Card className="transition-shadow hover:shadow-raised">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-sm text-ink-faint">{order.id}</p>
                    <p className="mt-1 text-sm text-ink-soft">
                      {order.items.map((i) => `${i.productName} × ${i.quantity}`).join(", ")}
                    </p>
                    <p className="mt-1 text-xs text-ink-faint">{formatDate(order.createdAt)}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <OrderStatusBadge status={order.orderStatus} />
                    <span className="font-mono text-sm font-semibold">{formatPrice(order.totalAmount)}</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Section>
  );
}
