import type { CustomerSummary } from "@/lib/types";
import { formatDate, formatPrice } from "@/lib/utils";
import { Table } from "@/components/ui/Table";
import { EmptyState } from "@/components/feedback/EmptyState";

export function CustomersTable({ customers }: { customers: CustomerSummary[] }) {
  return (
    <Table
      rows={customers}
      getRowKey={(c) => c.phone}
      emptyState={<EmptyState title="No customers yet" description="Customers appear here once orders come in." />}
      columns={[
        {
          key: "name",
          header: "Customer",
          render: (c) => (
            <div>
              <p className="font-semibold text-ink">{c.name}</p>
              <p className="text-xs text-ink-faint">{c.phone}</p>
            </div>
          ),
        },
        { key: "orders", header: "Orders", render: (c) => <span className="font-mono">{c.orderCount}</span> },
        {
          key: "spent",
          header: "Total spent",
          render: (c) => <span className="font-mono font-semibold">{formatPrice(c.totalSpent)}</span>,
        },
        {
          key: "last",
          header: "Last order",
          render: (c) => <span className="text-xs text-ink-faint">{formatDate(c.lastOrderAt)}</span>,
        },
      ]}
    />
  );
}
