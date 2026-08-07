"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const agentSchema = z.object({
  name: z.string().min(2, "Name is required"),
  username: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number")
    .optional()
    .or(z.literal("")),
});

export type AgentFormValues = z.infer<typeof agentSchema>;

interface AgentFormProps {
  onSubmit: (values: AgentFormValues) => void | Promise<void>;
  onCancel: () => void;
  submitting?: boolean;
}

export function AgentForm({ onSubmit, onCancel, submitting = false }: AgentFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AgentFormValues>({
    resolver: zodResolver(agentSchema),
    defaultValues: { name: "", username: "", password: "", phone: "" },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input label="Full name" required {...register("name")} error={errors.name?.message} />
      <Input label="Username" required autoComplete="username" {...register("username")} error={errors.username?.message} />
      <Input
        label="Temporary password"
        type="password"
        required
        autoComplete="new-password"
        helperText="They should change this after logging in for the first time."
        {...register("password")}
        error={errors.password?.message}
      />
      <Input
        label="Phone"
        type="tel"
        inputMode="numeric"
        placeholder="98765 43210"
        {...register("phone")}
        error={errors.phone?.message}
      />
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} disabled={submitting}>
          Cancel
        </Button>
        <Button type="submit" loading={submitting}>
          Add agent
        </Button>
      </div>
    </form>
  );
}
