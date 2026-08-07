import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AlertTone = "danger" | "warning" | "success" | "info";

const toneStyles: Record<AlertTone, string> = {
  danger: "border-danger/40 bg-danger-tint text-danger",
  warning: "border-warning/40 bg-warning-tint text-warning-dark",
  success: "border-success/40 bg-success-tint text-success",
  info: "border-info/40 bg-info-tint text-info",
};

interface AlertProps {
  tone?: AlertTone;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}

export function Alert({ tone = "info", title, children, action }: AlertProps) {
  return (
    <div role="alert" className={cn("rounded-md border px-4 py-3.5", toneStyles[tone])}>
      <p className="font-semibold">{title}</p>
      {children && <p className="mt-1 text-sm opacity-90">{children}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
