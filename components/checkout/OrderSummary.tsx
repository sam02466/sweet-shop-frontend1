import type { CartLine } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

interface OrderSummaryProps {
  lines: CartLine[];
  subtotal: number;
  deliveryCharge: number;
}

export function OrderSummary({ lines, subtotal, deliveryCharge }: OrderSummaryProps) {
  const total = subtotal + deliveryCharge;
  return (
    <div className="rounded-lg border border-paper-line bg-paper p-5">
      <h2 className="mb-4 font-display text-lg">Your order</h2>
      <ul className="space-y-2.5 border-b border-paper-line pb-4 text-sm">
        {lines.map((line) => (
          <li key={line.product.id} className="flex justify-between gap-3">
            <span className="text-ink-soft">
              {line.product.name} <span className="text-ink-faint">× {line.quantity}</span>
            </span>
            <span className="font-mono shrink-0">{formatPrice(line.product.price * line.quantity)}</span>
          </li>
        ))}
      </ul>
      <dl className="space-y-2.5 pt-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-ink-soft">Subtotal</dt>
          <dd className="font-mono">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink-soft">Delivery</dt>
          <dd className="font-mono">{deliveryCharge === 0 ? "Free" : formatPrice(deliveryCharge)}</dd>
        </div>
      </dl>
      <div className="mt-4 flex justify-between border-t border-paper-line pt-4">
        <span className="font-display text-lg">Total</span>
        <span className="font-mono text-lg font-semibold">{formatPrice(total)}</span>
      </div>
    </div>
  );
}
