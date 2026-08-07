"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { Product } from "@/lib/types";
import { CATEGORIES } from "@/lib/types";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { NumberInput } from "@/components/ui/NumberInput";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";

const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(80),
  category: z.enum(["SWEETS", "NAMKEEN", "SNACKS", "SEASONAL"]),
  description: z.string().max(300, "Keep it under 300 characters").optional(),
  price: z.coerce.number().int().positive("Price must be a positive number"),
  stock: z.coerce.number().int().min(0, "Stock can't be negative"),
  isAvailable: z.boolean(),
});

export type ProductFormValues = z.infer<typeof productSchema>;

interface ProductFormProps {
  product?: Product;
  onSubmit: (values: ProductFormValues) => void | Promise<void>;
  onCancel: () => void;
  submitting?: boolean;
}

/** Add/Edit Product form — component_library.md §8. Price is entered and
 *  displayed in rupees here for usability; converted to paise by the
 *  caller before it ever reaches the (future) API, matching the
 *  Product.price integer-paise field in 04_DATABASE_DESIGN.md. */
export function ProductForm({ product, onSubmit, onCancel, submitting = false }: ProductFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: product
      ? {
          name: product.name,
          category: product.category,
          description: product.description ?? "",
          price: product.price / 100,
          stock: product.stock,
          isAvailable: product.isAvailable,
        }
      : {
          name: "",
          category: "SWEETS",
          description: "",
          price: undefined,
          stock: 0,
          isAvailable: true,
        },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input label="Product name" required {...register("name")} error={errors.name?.message} />

      <Select
        label="Category"
        required
        options={CATEGORIES}
        error={errors.category?.message}
        {...register("category")}
      />

      <Textarea
        label="Description"
        helperText="Optional — shown on the product card."
        {...register("description")}
        error={errors.description?.message}
      />

      <div className="grid grid-cols-2 gap-4">
        <NumberInput
          label="Price"
          prefix="₹"
          required
          step="0.01"
          min="0"
          {...register("price")}
          error={errors.price?.message}
        />
        <NumberInput
          label="Stock"
          required
          min="0"
          {...register("stock")}
          error={errors.stock?.message}
        />
      </div>

      <Checkbox label="Available for purchase" {...register("isAvailable")} />

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
        <Button type="submit" loading={submitting}>
          {product ? "Save changes" : "Add product"}
        </Button>
      </div>
    </form>
  );
}
