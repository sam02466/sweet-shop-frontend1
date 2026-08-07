import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Spinner } from "./Spinner";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost" | "icon";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-maroon text-paper hover:bg-maroon-dark active:bg-maroon-dark disabled:bg-ink-faint",
  secondary:
    "bg-transparent text-maroon border border-maroon hover:bg-maroon-tint disabled:text-ink-faint disabled:border-ink-faint",
  danger: "bg-danger text-paper hover:brightness-95 disabled:bg-ink-faint",
  ghost: "bg-transparent text-ink hover:bg-paper-deep disabled:text-ink-faint",
  icon: "bg-transparent text-ink-soft hover:bg-paper-deep rounded-full p-2",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm gap-1.5",
  md: "h-11 px-5 text-base gap-2",
  lg: "h-13 px-6 text-base gap-2",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    fullWidth = false,
    disabled,
    className,
    children,
    ...props
  },
  ref
) {
  const isIcon = variant === "icon";
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex items-center justify-center rounded-md font-sans font-semibold transition-colors tap-target",
        "disabled:cursor-not-allowed",
        !isIcon && sizeClasses[size],
        variantClasses[variant],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {loading && <Spinner size={size === "sm" ? "xs" : "sm"} tone={variant === "primary" || variant === "danger" ? "light" : "dark"} />}
      {children}
    </button>
  );
});
