"use client";

import QRCode from "react-qr-code";
import type { Order } from "@/lib/types";
import { encodeQrPayload } from "@/lib/qr";

export function OrderQrCode({ order, size = 160 }: { order: Order; size?: number }) {
  const value = encodeQrPayload({ orderId: order.id, qrToken: order.qrToken });

  return (
    <div className="inline-flex flex-col items-center gap-2 rounded-md bg-white p-3">
      <QRCode value={value} size={size} bgColor="#FFFFFF" fgColor="#2B1810" />
      <p className="font-mono text-[11px] text-ink-faint">
        {order.orderType === "PICKUP" ? "Show this at the counter" : "Show this to your delivery agent"}
      </p>
    </div>
  );
}
