import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  emptyState?: ReactNode;
}

/** Reusable Table — component_library.md §10. Renders as a scrollable
 *  table on tablet/desktop and stacks into cards on mobile so no data
 *  is ever clipped on small screens. */
export function Table<T>({ columns, rows, getRowKey, emptyState }: TableProps<T>) {
  if (rows.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div>
      {/* Desktop / tablet */}
      <div className="hidden overflow-x-auto rounded-lg border border-paper-line sm:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-paper-deep">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-ink-soft"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-paper-line">
            {rows.map((row) => (
              <tr key={getRowKey(row)} className="bg-paper hover:bg-paper-deep/60">
                {columns.map((col) => (
                  <td key={col.key} className={cn("px-4 py-3.5 align-middle text-sm", col.className)}>
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile stacked cards */}
      <div className="flex flex-col gap-3 sm:hidden">
        {rows.map((row) => (
          <div key={getRowKey(row)} className="rounded-lg border border-paper-line bg-paper p-4 shadow-card">
            {columns.map((col) => (
              <div key={col.key} className="flex items-center justify-between gap-3 py-1.5 first:pt-0 last:pb-0">
                <span className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
                  {col.header}
                </span>
                <span className="text-sm">{col.render(row)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
