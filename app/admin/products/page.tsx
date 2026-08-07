"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProductsTable } from "@/components/dashboard/ProductsTable";
import { ProductForm, type ProductFormValues } from "@/components/product/ProductForm";
import { Modal, ConfirmModal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { ART_BY_CATEGORY } from "@/lib/art";
import type { Product } from "@/lib/types";

export default function AdminProductsPage() {
  const { show } = useToast();
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | undefined>(undefined);
  const [deleting, setDeleting] = useState<Product | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function openAdd() {
    setEditing(undefined);
    setFormOpen(true);
  }

  function openEdit(product: Product) {
    setEditing(product);
    setFormOpen(true);
  }

  async function handleSubmit(values: ProductFormValues) {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 400)); // stands in for the future POST/PATCH /api/products call

    if (editing) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editing.id
            ? {
                ...p,
                ...values,
                description: values.description || null,
                price: Math.round(values.price * 100),
              }
            : p
        )
      );
      show(`Updated ${values.name}`, "success");
    } else {
      const newProduct: Product = {
        id: `prod_${Date.now().toString(36)}`,
        name: values.name,
        category: values.category,
        description: values.description || null,
        image: "",
        artVariant: ART_BY_CATEGORY[values.category],
        price: Math.round(values.price * 100),
        stock: values.stock,
        isAvailable: values.isAvailable,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setProducts((prev) => [newProduct, ...prev]);
      show(`Added ${values.name}`, "success");
    }

    setSubmitting(false);
    setFormOpen(false);
  }

  async function handleDelete() {
    if (!deleting) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 400)); // stands in for DELETE /api/products/{id}
    setProducts((prev) => prev.filter((p) => p.id !== deleting.id));
    show(`Deleted ${deleting.name}`, "success");
    setSubmitting(false);
    setDeleting(null);
  }

  return (
    <DashboardLayout title="Products">
      <div className="mb-6 flex justify-end">
        <Button onClick={openAdd}>Add product</Button>
      </div>

      <ProductsTable products={products} onEdit={openEdit} onDelete={setDeleting} />

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? "Edit product" : "Add product"}>
        <ProductForm
          product={editing}
          onSubmit={handleSubmit}
          onCancel={() => setFormOpen(false)}
          submitting={submitting}
        />
      </Modal>

      <ConfirmModal
        open={!!deleting}
        title="Delete product?"
        description={`"${deleting?.name}" will be removed from the catalog. This can't be undone.`}
        confirmLabel="Delete"
        danger
        loading={submitting}
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </DashboardLayout>
  );
}
