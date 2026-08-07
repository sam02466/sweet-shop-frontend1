"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Section, SectionHeader } from "@/components/layout/Container";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function TrackOrderPage() {
  const router = useRouter();
  const [orderId, setOrderId] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = orderId.trim();
    if (!trimmed) {
      setError("Enter your order ID.");
      return;
    }
    setError(null);
    router.push(`/order-confirmation/${trimmed}`);
  }

  return (
    <Section band="paper" className="pt-10 sm:pt-12">
      <SectionHeader title="Track your order" subtitle="Enter the order ID from your confirmation page or receipt." />
      <Card className="mx-auto max-w-sm">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            label="Order ID"
            placeholder="ord_abc123"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            error={error ?? undefined}
          />
          <Button type="submit" fullWidth>
            Track order
          </Button>
        </form>
      </Card>
      <p className="mt-4 text-center text-sm text-ink-faint">
        Want to see everything you've ordered?{" "}
        <Link href="/order-history" className="font-semibold text-maroon hover:underline">
          View order history
        </Link>
      </p>
    </Section>
  );
}
