import { cn } from "@/lib/utils";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (next: number) => void;
  max?: number;
  min?: number;
  size?: "sm" | "md";
}

export function QuantitySelector({ quantity, onChange, max = 99, min = 1, size = "md" }: QuantitySelectorProps) {
  const dim = size === "sm" ? "h-8 w-8" : "h-9 w-9";
  return (
    <div className="inline-flex items-center rounded-md border border-paper-line">
      <button
        type="button"
        onClick={() => onChange(Math.max(min - 1, quantity - 1))}
        aria-label="Decrease quantity"
        disabled={quantity <= min}
        className={cn("flex items-center justify-center text-ink-soft hover:bg-paper-deep disabled:opacity-30 tap-target", dim)}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M2.5 7h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      <span className="min-w-[2rem] text-center font-mono text-sm font-semibold text-ink" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        aria-label="Increase quantity"
        disabled={quantity >= max}
        className={cn("flex items-center justify-center text-ink-soft hover:bg-paper-deep disabled:opacity-30 tap-target", dim)}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M7 2.5v9M2.5 7h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
