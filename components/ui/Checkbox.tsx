import { InputHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, id, className, ...props },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <label htmlFor={inputId} className="flex cursor-pointer items-center gap-2.5 tap-target">
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        className={cn(
          "h-5 w-5 shrink-0 rounded border-2 border-paper-line text-maroon accent-maroon",
          "focus:outline-none focus-visible:shadow-focus",
          className
        )}
        {...props}
      />
      <span className="text-base text-ink">{label}</span>
    </label>
  );
});
