"use client";

import type { DeliveryAgent, Order, OrderStatus } from "@/lib/types";
import { ORDER_STATUS_SEQUENCE } from "@/lib/types";
import { formatDate, formatPrice } from "@/lib/utils";
import { Table } from "@/components/ui/Table";
import { OrderStatusBadge, PaymentBadge } from "@/components/ui/Badge";
import { Select } from "@/components/ui/Select";
import { EmptyState } from "@/components/feedback/EmptyState";

interface OrdersTableProps {
  orders: Order[];
  onStatusChange?: (orderId: string, status: OrderStatus) => void;
  agents?: DeliveryAgent[];
  onAssignAgent?: (orderId: string, agentId: string) => void;
  compact?: boolean;
}

export function OrdersTable({ orders, onStatusChange, agents, onAssignAgent, compact = false }: OrdersTableProps) {
  return (
    <Table
      rows={orders}
      getRowKey={(o) => o.id}
      emptyState={
        <EmptyState title="No orders yet" description="Orders placed on the storefront will show up here." />
      }
      columns={[
        {
          key: "id",
          header: "Order",
          render: (o) => <span className="font-mono text-xs text-ink-faint">{o.id}</span>,
        },
        {
          key: "customer",
          header: "Customer",
          render: (o) => (
            <div>
              <p className="font-semibold text-ink">{o.customerName}</p>
              <p className="text-xs text-ink-faint">{o.phone}</p>
            </div>
          ),
        },
        {
          key: "type",
          header: "Type",
          render: (o) => <span className="text-ink-soft">{o.orderType === "DELIVERY" ? "Delivery" : "Pickup"}</span>,
        },
        {
          key: "total",
          header: "Total",
          render: (o) => <span className="font-mono font-semibold">{formatPrice(o.totalAmount)}</span>,
        },
        {
          key: "payment",
          header: "Payment",
          render: (o) => <PaymentBadge status={o.paymentStatus} />,
        },
        {
          key: "status",
          header: "Status",
          render: (o) =>
            onStatusChange ? (
              <Select
                aria-label={`Update status for order ${o.id}`}
                value={o.orderStatus}
                onChange={(e) => onStatusChange(o.id, e.target.value as OrderStatus)}
                options={[...ORDER_STATUS_SEQUENCE, "CANCELLED"].map((s) => ({
                  value: s,
                  label: s
                    .split("_")
                    .map((w) => w[0] + w.slice(1).toLowerCase())
                    .join(" "),
                }))}
                className="h-9 min-w-[10rem] text-sm"
              />
            ) : (
              <OrderStatusBadge status={o.orderStatus} />
            ),
        },
        ...(compact || !agents || !onAssignAgent
          ? []
          : [
              {
                key: "agent",
                header: "Agent",
                render: (o: Order) =>
                  o.orderType !== "DELIVERY" ? (
                    <span className="text-xs text-ink-faint">Pickup — n/a</span>
                  ) : (
                    <Select
                      aria-label={`Assign delivery agent for order ${o.id}`}
                      value={o.assignedAgent?.id ?? ""}
                      placeholder="Unassigned"
                      onChange={(e) => e.target.value && onAssignAgent!(o.id, e.target.value)}
                      options={agents.filter((a) => a.isActive).map((a) => ({ value: a.id, label: a.name }))}
                      className="h-9 min-w-[9rem] text-sm"
                    />
                  ),
              },
            ]),
        ...(compact
          ? []
          : [
              {
                key: "date",
                header: "Placed",
                render: (o: Order) => <span className="text-xs text-ink-faint">{formatDate(o.createdAt)}</span>,
              },
            ]),
      ]}
    />
  );
}
