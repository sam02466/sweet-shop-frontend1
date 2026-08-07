import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "pistachio"
  | "maroon"
  | "gold"
  | "teal"
  | "neutral";

const toneClasses: Record<BadgeTone, string> = {
  success: "bg-success-tint text-success",
  warning: "bg-warning-tint text-warning-dark",
  danger: "bg-danger-tint text-danger",
  info: "bg-info-tint text-info",
  pistachio: "bg-pistachio-tint text-pistachio-dark",
  maroon: "bg-maroon-tint text-maroon",
  gold: "bg-gold-tint text-gold-dark",
  teal: "bg-teal-tint text-teal",
  neutral: "bg-paper-deep text-ink-soft",
};

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  dot?: boolean;
  className?: string;
}

export function Badge({ tone = "neutral", children, dot = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        toneClasses[tone],
        className
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

/** Product stock badge — component_library.md §13. */
export function StockBadge({ stock, isAvailable }: { stock: number; isAvailable: boolean }) {
  if (!isAvailable || stock <= 0) {
    return <Badge tone="danger">Out of stock</Badge>;
  }
  if (stock <= 5) {
    return <Badge tone="warning">Only {stock} left</Badge>;
  }
  return <Badge tone="success">In stock</Badge>;
}

const paymentToneMap: Record<string, BadgeTone> = {
  PAID: "success",
  PENDING: "warning",
  FAILED: "danger",
  REFUNDED: "info",
};

export function PaymentBadge({ status }: { status: string }) {
  return <Badge tone={paymentToneMap[status] ?? "neutral"}>{status[0] + status.slice(1).toLowerCase()}</Badge>;
}

const orderToneMap: Record<string, BadgeTone> = {
  PENDING: "warning",
  CONFIRMED: "info",
  PREPARING: "pistachio",
  READY: "teal",
  OUT_FOR_DELIVERY: "maroon",
  DELIVERED: "success",
  CANCELLED: "danger",
};

export function OrderStatusBadge({ status }: { status: string }) {
  const label = status
    .split("_")
    .map((w) => w[0] + w.slice(1).toLowerCase())
    .join(" ");
  return <Badge tone={orderToneMap[status] ?? "neutral"}>{label}</Badge>;
}
