"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { OrderType } from "@/lib/types";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { DeliverySelector } from "./DeliverySelector";

const checkoutSchema = z
  .object({
    customerName: z.string().min(2, "Enter your full name"),
    phone: z
      .string()
      .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
    orderType: z.enum(["DELIVERY", "PICKUP"]),
    address: z.string().optional(),
  })
  // FR-04: address is required for delivery, not for pickup.
  .refine((data) => data.orderType !== "DELIVERY" || (data.address && data.address.trim().length >= 8), {
    message: "Enter a delivery address",
    path: ["address"],
  });

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

interface CheckoutFormProps {
  onSubmit: (values: CheckoutFormValues) => void | Promise<void>;
  onOrderTypeChange?: (type: OrderType) => void;
  submitting?: boolean;
}

export function CheckoutForm({ onSubmit, onOrderTypeChange, submitting = false }: CheckoutFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { customerName: "", phone: "", orderType: "DELIVERY", address: "" },
  });

  const orderType = watch("orderType");

  useEffect(() => {
    onOrderTypeChange?.(orderType);
  }, [orderType, onOrderTypeChange]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input label="Full name" required autoComplete="name" {...register("customerName")} error={errors.customerName?.message} />

      <Input
        label="Mobile number"
        required
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        placeholder="98765 43210"
        {...register("phone")}
        error={errors.phone?.message}
      />

      <DeliverySelector
        value={orderType}
        onChange={(v: OrderType) => setValue("orderType", v, { shouldValidate: true })}
      />

      {orderType === "DELIVERY" && (
        <Textarea
          label="Delivery address"
          required
          autoComplete="street-address"
          placeholder="House / flat, street, area, city, PIN"
          {...register("address")}
          error={errors.address?.message}
        />
      )}

      <Button type="submit" fullWidth size="lg" loading={submitting}>
        Place order
      </Button>
      <p className="text-center text-xs text-ink-faint">
        Payment happens on the next step — nothing is charged yet.
      </p>
    </form>
  );
}
