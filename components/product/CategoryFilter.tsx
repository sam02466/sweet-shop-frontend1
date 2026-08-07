import type { Category } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  value: Category | "ALL";
  onChange: (value: Category | "ALL") => void;
}

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  const options: { value: Category | "ALL"; label: string }[] = [
    { value: "ALL", label: "All" },
    ...CATEGORIES,
  ];

  return (
    <div role="tablist" aria-label="Filter by category" className="flex gap-2 overflow-x-auto pb-1">
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold tap-target transition-colors",
              active
                ? "border-maroon bg-maroon text-paper"
                : "border-paper-line bg-paper text-ink-soft hover:border-gold"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
