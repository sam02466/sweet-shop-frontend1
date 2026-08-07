import { formatPrice } from "@/lib/utils";

interface SalesChartProps {
  data: { label: string; amount: number }[];
}

export function SalesChart({ data }: SalesChartProps) {
  const max = Math.max(...data.map((d) => d.amount), 1);

  return (
    <div className="rounded-lg border border-paper-line bg-paper p-5">
      <h2 className="mb-5 font-display text-lg">Sales this week</h2>
      <div className="flex h-40 items-end gap-3">
        {data.map((point) => {
          const heightPct = Math.max((point.amount / max) * 100, 4);
          return (
            <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-full w-full items-end">
                <div
                  className="w-full rounded-t-sm bg-maroon transition-all"
                  style={{ height: `${heightPct}%` }}
                  title={formatPrice(point.amount)}
                />
              </div>
              <span className="text-xs font-medium text-ink-faint">{point.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
