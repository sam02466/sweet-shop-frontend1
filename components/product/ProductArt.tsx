import type { ArtVariant } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Placeholder product art. Task 1 (Frontend) has no real photography —
 * these simple geometric marks stand in for the shop's own vocabulary
 * (a round ladoo, a diamond-cut barfi, a coiled jalebi, a paper namkeen
 * cone, a ribboned gift box) instead of a generic gradient tile.
 * Task 2's upload API supplies real URLs later; swap <ProductArt> for
 * <Image src={product.image} /> at that point.
 */
export function ProductArt({ variant, className }: { variant: ArtVariant; className?: string }) {
  return (
    <div
      className={cn(
        "flex aspect-square w-full items-center justify-center bg-gradient-to-br",
        bgFor(variant),
        className
      )}
    >
      <svg width="46%" height="46%" viewBox="0 0 100 100" fill="none" aria-hidden="true">
        {artFor(variant)}
      </svg>
    </div>
  );
}

function bgFor(variant: ArtVariant): string {
  switch (variant) {
    case "ladoo":
      return "from-gold-tint to-gold/25";
    case "barfi":
      return "from-maroon-tint to-maroon/15";
    case "jalebi":
      return "from-rose-tint to-rose/20";
    case "namkeen":
      return "from-pistachio-tint to-pistachio/20";
    case "gift-box":
      return "from-maroon-tint to-gold/25";
    case "seasonal":
      return "from-rose-tint to-gold/20";
  }
}

function artFor(variant: ArtVariant) {
  switch (variant) {
    case "ladoo":
      return (
        <>
          <circle cx="50" cy="52" r="30" fill="#B8842A" />
          <circle cx="40" cy="42" r="3" fill="#F6EAD1" opacity="0.7" />
          <circle cx="60" cy="38" r="2.5" fill="#F6EAD1" opacity="0.7" />
          <circle cx="63" cy="58" r="3" fill="#F6EAD1" opacity="0.7" />
          <circle cx="38" cy="63" r="2.2" fill="#F6EAD1" opacity="0.7" />
        </>
      );
    case "barfi":
      return (
        <>
          <rect x="24" y="24" width="52" height="52" rx="3" fill="#7A1D2B" transform="rotate(45 50 50)" />
          <rect x="34" y="34" width="32" height="32" rx="2" fill="#B8842A" transform="rotate(45 50 50)" opacity="0.5" />
        </>
      );
    case "jalebi":
      return (
        <path
          d="M50 20c16 0 28 12 28 26S66 72 50 72 22 62 22 48c0-9 7-16 16-16 6 0 11 4 11 10 0 4-3 7-7 7-3 0-5-2-5-5"
          stroke="#B4415A"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      );
    case "namkeen":
      return (
        <>
          <path d="M32 30 L68 30 L58 78 L42 78 Z" fill="#6F8B57" />
          <circle cx="42" cy="42" r="2" fill="#E7EEDF" />
          <circle cx="54" cy="48" r="2" fill="#E7EEDF" />
          <circle cx="46" cy="58" r="2" fill="#E7EEDF" />
          <circle cx="56" cy="64" r="2" fill="#E7EEDF" />
        </>
      );
    case "gift-box":
      return (
        <>
          <rect x="20" y="42" width="60" height="36" rx="2" fill="#7A1D2B" />
          <rect x="20" y="42" width="60" height="10" fill="#5A1420" />
          <rect x="46" y="42" width="8" height="36" fill="#B8842A" />
          <path d="M50 42c-10-14-24-10-24 0M50 42c10-14 24-10 24 0" stroke="#B8842A" strokeWidth="4" fill="none" />
        </>
      );
    case "seasonal":
      return (
        <>
          <path d="M50 22c16 0 28 12 28 26S66 72 50 72 22 62 22 48c0-9 7-16 16-16 6 0 11 4 11 10 0 4-3 7-7 7-3 0-5-2-5-5" stroke="#B4415A" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <circle cx="74" cy="26" r="4" fill="#B8842A" />
        </>
      );
  }
}
