"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AgentsTable } from "@/components/dashboard/AgentsTable";
import { AgentForm, type AgentFormValues } from "@/components/dashboard/AgentForm";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { MOCK_AGENTS } from "@/lib/mock-data";
import type { DeliveryAgent } from "@/lib/types";

export default function AdminAgentsPage() {
  const { show } = useToast();
  const [agents, setAgents] = useState<DeliveryAgent[]>(MOCK_AGENTS);
  const [formOpen, setFormOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(values: AgentFormValues) {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 400)); // stands in for POST /api/admin/agents

    const newAgent: DeliveryAgent = {
      id: `agent_${Date.now().toString(36)}`,
      username: values.username,
      name: values.name,
      phone: values.phone || null,
      isActive: true,
    };
    setAgents((prev) => [newAgent, ...prev]);
    show(`Added ${values.name}`, "success");
    setSubmitting(false);
    setFormOpen(false);
  }

  return (
    <DashboardLayout title="Delivery Agents">
      <div className="mb-6 flex justify-end">
        <Button onClick={() => setFormOpen(true)}>Add agent</Button>
      </div>

      <AgentsTable agents={agents} />

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title="Add delivery agent">
        <AgentForm onSubmit={handleSubmit} onCancel={() => setFormOpen(false)} submitting={submitting} />
      </Modal>
    </DashboardLayout>
  );
}
