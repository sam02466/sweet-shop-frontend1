"use client";

import { useState } from "react";
import { AgentLayout } from "@/components/layout/AgentLayout";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/feedback/EmptyState";
import { QrScanner } from "@/components/agent/QrScanner";
import { OrderQrCode } from "@/components/agent/OrderQrCode";
import { useToast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/utils";
import { MOCK_ORDERS } from "@/lib/mock-data";
import type { Order } from "@/lib/types";
import type { QrPayload } from "@/lib/qr";

/**
 * "My deliveries" = orders assigned to an agent, still out for delivery.
 * The mocked login doesn't identify a specific agent (matches /admin's
 * same mocked pattern), so this shows every currently-assigned delivery
 * rather than filtering to "this" agent — the real GET /api/agent/orders
 * already scopes to the logged-in agent server-side.
 */
export default function AgentDeliveriesPage() {
  const { show } = useToast();
  const [orders, setOrders] = useState<Order[]>(
    MOCK_ORDERS.filter((o) => o.orderType === "DELIVERY" && o.assignedAgent && o.orderStatus === "OUT_FOR_DELIVERY")
  );
  const [scanningOrderId, setScanningOrderId] = useState<string | null>(null);
  const [revealedQrOrderId, setRevealedQrOrderId] = useState<string | null>(null);

  const scanningOrder = orders.find((o) => o.id === scanningOrderId) ?? null;

  function handleDecoded(payload: QrPayload) {
    if (!scanningOrder) return;
    if (payload.orderId !== scanningOrder.id) {
      show("That code is for a different order.", "error");
      return;
    }
    // Real backend also checks the token server-side (POST
    // /api/orders/{id}/verify-qr) — this mocked check mirrors that logic
    // locally since there's nothing to call yet.
    if (payload.qrToken !== scanningOrder.qrToken) {
      show("QR code doesn't match this order.", "error");
      return;
    }

    setOrders((prev) => prev.filter((o) => o.id !== scanningOrder.id));
    setScanningOrderId(null);
    show(`Delivery to ${scanningOrder.customerName} completed`, "success");
  }

  return (
    <AgentLayout title="My Deliveries">
      {orders.length === 0 ? (
        <EmptyState title="No deliveries right now" description="Assigned deliveries will show up here." />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id}>
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg">{order.customerName}</p>
                  <a href={`tel:${order.phone}`} className="text-sm text-maroon hover:underline">
                    {order.phone}
                  </a>
                </div>
                <Badge tone="maroon">{formatPrice(order.totalAmount)}</Badge>
              </div>

              <p className="mb-1 text-sm text-ink-soft">{order.address}</p>
              <p className="mb-4 text-xs text-ink-faint">
                {order.items.map((i) => `${i.productName} × ${i.quantity}`).join(", ")}
              </p>

              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(order.address ?? "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="secondary" fullWidth>
                    Navigate
                  </Button>
                </a>
                <Button className="flex-1" fullWidth onClick={() => setScanningOrderId(order.id)}>
                  Complete delivery
                </Button>
              </div>

              {/* Mainly so this is testable end-to-end in one browser —
                  point a second device's camera at this on-screen code
                  instead of needing a real customer's receipt. */}
              <button
                onClick={() => setRevealedQrOrderId(revealedQrOrderId === order.id ? null : order.id)}
                className="mt-2 text-xs text-ink-faint underline-offset-2 hover:underline"
              >
                {revealedQrOrderId === order.id ? "Hide test QR code" : "Show test QR code"}
              </button>

              {revealedQrOrderId === order.id && (
                <div className="mt-3 flex justify-center border-t border-paper-line pt-4">
                  <OrderQrCode order={order} size={140} />
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      <QrScanner
        open={!!scanningOrder}
        onClose={() => setScanningOrderId(null)}
        onDecoded={handleDecoded}
      />
    </AgentLayout>
  );
}
