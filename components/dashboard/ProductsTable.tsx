"use client";

import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Table } from "@/components/ui/Table";
import { StockBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/feedback/EmptyState";
import { ProductArt } from "@/components/product/ProductArt";

interface ProductsTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function ProductsTable({ products, onEdit, onDelete }: ProductsTableProps) {
  return (
    <Table
      rows={products}
      getRowKey={(p) => p.id}
      emptyState={
        <EmptyState title="No products yet" description="Add your first product to start selling." />
      }
      columns={[
        {
          key: "product",
          header: "Product",
          render: (p) => (
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-md">
                <ProductArt variant={p.artVariant} />
              </div>
              <div>
                <p className="font-semibold text-ink">{p.name}</p>
                <p className="text-xs capitalize text-ink-faint">{p.category.toLowerCase()}</p>
              </div>
            </div>
          ),
        },
        {
          key: "price",
          header: "Price",
          render: (p) => <span className="font-mono">{formatPrice(p.price)}</span>,
        },
        {
          key: "stock",
          header: "Stock",
          render: (p) => <span className="font-mono">{p.stock}</span>,
        },
        {
          key: "status",
          header: "Status",
          render: (p) => <StockBadge stock={p.stock} isAvailable={p.isAvailable} />,
        },
        {
          key: "actions",
          header: "Actions",
          render: (p) => (
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" onClick={() => onEdit(p)}>
                Edit
              </Button>
              <Button size="sm" variant="ghost" className="text-danger hover:bg-danger-tint" onClick={() => onDelete(p)}>
                Delete
              </Button>
            </div>
          ),
        },
      ]}
    />
  );
}
