"use client";

import type { DeliveryAgent } from "@/lib/types";
import { Table } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/feedback/EmptyState";

export function AgentsTable({ agents }: { agents: DeliveryAgent[] }) {
  return (
    <Table
      rows={agents}
      getRowKey={(a) => a.id}
      emptyState={
        <EmptyState title="No delivery agents yet" description="Add one so you can assign deliveries to them." />
      }
      columns={[
        {
          key: "name",
          header: "Name",
          render: (a) => (
            <div>
              <p className="font-semibold text-ink">{a.name}</p>
              <p className="text-xs text-ink-faint">@{a.username}</p>
            </div>
          ),
        },
        { key: "phone", header: "Phone", render: (a) => a.phone ?? "—" },
        {
          key: "status",
          header: "Status",
          render: (a) => <Badge tone={a.isActive ? "success" : "neutral"}>{a.isActive ? "Active" : "Inactive"}</Badge>,
        },
      ]}
    />
  );
}
