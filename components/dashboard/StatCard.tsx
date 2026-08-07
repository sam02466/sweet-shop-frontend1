import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  icon?: ReactNode;
  tone?: "maroon" | "gold" | "pistachio" | "ink";
}

const toneClasses = {
  maroon: "bg-maroon-tint text-maroon",
  gold: "bg-gold-tint text-gold-dark",
  pistachio: "bg-pistachio-tint text-pistachio-dark",
  ink: "bg-paper-deep text-ink-soft",
};

export function StatCard({ label, value, icon, tone = "ink" }: StatCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-paper-line bg-paper p-5 shadow-card">
      {icon && (
        <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-full", toneClasses[tone])}>
          {icon}
        </span>
      )}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">{label}</p>
        <p className="mt-1 font-mono text-2xl font-semibold text-ink">{value}</p>
      </div>
    </div>
  );
}
