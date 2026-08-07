"use client";

import { useMemo, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { CustomersTable } from "@/components/dashboard/CustomersTable";
import { Input } from "@/components/ui/Input";
import { getMockCustomers } from "@/lib/mock-data";

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");
  const customers = useMemo(() => getMockCustomers(), []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return customers;
    return customers.filter((c) => c.name.toLowerCase().includes(q) || c.phone.includes(q));
  }, [customers, search]);

  return (
    <DashboardLayout title="Customers">
      <div className="mb-6 max-w-xs">
        <Input placeholder="Search by name or phone" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <CustomersTable customers={filtered} />
    </DashboardLayout>
  );
}
