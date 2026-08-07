import { formatPrice } from "@/lib/utils";

interface CartSummaryProps {
  subtotal: number;
  deliveryCharge: number;
  freeDeliveryThreshold?: number;
}

export function CartSummary({ subtotal, deliveryCharge, freeDeliveryThreshold = 50000 }: CartSummaryProps) {
  const total = subtotal + deliveryCharge;
  const remaining = freeDeliveryThreshold - subtotal;

  return (
    <div className="rounded-lg border border-paper-line bg-paper p-5">
      <h2 className="mb-4 font-display text-lg">Order summary</h2>
      <dl className="space-y-2.5 text-sm">
        <div className="flex justify-between">
          <dt className="text-ink-soft">Subtotal</dt>
          <dd className="font-mono">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-ink-soft">Delivery</dt>
          <dd className="font-mono">{deliveryCharge === 0 ? "Free" : formatPrice(deliveryCharge)}</dd>
        </div>
        {deliveryCharge > 0 && remaining > 0 && (
          <p className="rounded-md bg-gold-tint px-3 py-2 text-xs font-semibold text-gold-dark">
            Add {formatPrice(remaining)} more for free delivery
          </p>
        )}
      </dl>
      <div className="mt-4 flex justify-between border-t border-paper-line pt-4">
        <span className="font-display text-lg">Total</span>
        <span className="font-mono text-lg font-semibold">{formatPrice(total)}</span>
      </div>
    </div>
  );
}
