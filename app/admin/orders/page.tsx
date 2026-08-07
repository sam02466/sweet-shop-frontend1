"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { OrdersTable } from "@/components/dashboard/OrdersTable";
import { useToast } from "@/components/ui/Toast";
import { MOCK_AGENTS, MOCK_ORDERS } from "@/lib/mock-data";
import type { Order, OrderStatus } from "@/lib/types";

export default function AdminOrdersPage() {
  const { show } = useToast();
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

  function handleStatusChange(orderId: string, status: OrderStatus) {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, orderStatus: status, updatedAt: new Date().toISOString() } : o))
    );
    show(`Order ${orderId} marked ${status.replace(/_/g, " ").toLowerCase()}`, "success");
  }

  function handleAssignAgent(orderId: string, agentId: string) {
    const agent = MOCK_AGENTS.find((a) => a.id === agentId);
    if (!agent) return;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              assignedAgent: { id: agent.id, name: agent.name },
              // Mirrors the real PATCH /api/orders/{id}/assign, which
              // bumps status the moment an order is handed to an agent.
              orderStatus: "OUT_FOR_DELIVERY",
              updatedAt: new Date().toISOString(),
            }
          : o
      )
    );
    show(`Assigned to ${agent.name}`, "success");
  }

  return (
    <DashboardLayout title="Orders">
      <OrdersTable
        orders={orders}
        onStatusChange={handleStatusChange}
        agents={MOCK_AGENTS}
        onAssignAgent={handleAssignAgent}
      />
    </DashboardLayout>
  );
}
