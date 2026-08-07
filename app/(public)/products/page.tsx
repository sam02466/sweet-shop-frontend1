"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Section, SectionHeader } from "@/components/layout/Container";
import { CategoryFilter } from "@/components/product/CategoryFilter";
import { ProductGrid } from "@/components/product/ProductGrid";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import type { Category } from "@/lib/types";

function ProductsPageInner() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") as Category | null) ?? "ALL";
  const [category, setCategory] = useState<Category | "ALL">(initialCategory);

  const products = useMemo(
    () => (category === "ALL" ? MOCK_PRODUCTS : MOCK_PRODUCTS.filter((p) => p.category === category)),
    [category]
  );

  return (
    <Section band="paper" className="pt-10 sm:pt-12">
      <SectionHeader title="Our products" subtitle="Everything on the counter, in one place." />
      <div className="mb-6">
        <CategoryFilter value={category} onChange={setCategory} />
      </div>
      <ProductGrid products={products} />
    </Section>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={null}>
      <ProductsPageInner />
    </Suspense>
  );
}
