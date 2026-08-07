import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { OrdersTable } from "@/components/dashboard/OrdersTable";
import { formatPrice } from "@/lib/utils";
import { MOCK_DASHBOARD_STATS, MOCK_ORDERS } from "@/lib/mock-data";

export default function AdminDashboardPage() {
  const stats = MOCK_DASHBOARD_STATS;
  const recentOrders = MOCK_ORDERS.slice(0, 4);

  return (
    <DashboardLayout title="Dashboard">
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Today's orders" value={String(stats.todaysOrders)} tone="maroon" icon={<ReceiptIcon />} />
        <StatCard label="Pending orders" value={String(stats.pendingOrders)} tone="gold" icon={<ClockIcon />} />
        <StatCard label="Revenue (7d)" value={formatPrice(stats.totalRevenue)} tone="pistachio" icon={<CoinIcon />} />
        <StatCard label="Products" value={String(stats.productCount)} icon={<BoxIcon />} />
      </div>

      <div className="mb-8">
        <SalesChart data={stats.dailySales} />
      </div>

      <div>
        <h2 className="mb-4 font-display text-lg">Recent orders</h2>
        <OrdersTable orders={recentOrders} compact />
      </div>
    </DashboardLayout>
  );
}

function ReceiptIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 3h10v14l-2-1.3L11 17l-2-1.3L7 17l-2-1.3V3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M7.5 7h5M7.5 10h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 5.5V10l3 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function CoinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 6v8M7.5 8.2a2 2 0 0 1 2-1.7h1a1.8 1.8 0 0 1 0 3.5h-1a1.8 1.8 0 0 0 0 3.5h1a2 2 0 0 0 2-1.7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function BoxIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 6.5l7-3 7 3-7 3-7-3zM3 6.5v8l7 3M17 6.5v8l-7 3M3 6.5l7 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
