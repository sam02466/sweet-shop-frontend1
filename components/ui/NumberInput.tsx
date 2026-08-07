import { InputHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

interface NumberInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  helperText?: string;
  error?: string;
  prefix?: string;
}

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput(
  { label, helperText, error, prefix, id, className, required, ...props },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold text-ink">
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft font-mono text-sm">
            {prefix}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          type="number"
          inputMode="numeric"
          required={required}
          aria-invalid={!!error || undefined}
          className={cn(
            "h-11 w-full rounded-md border bg-paper px-3.5 text-base font-mono text-ink placeholder:text-ink-faint",
            "focus:outline-none focus-visible:shadow-focus",
            prefix && "pl-9",
            error ? "border-danger" : "border-paper-line",
            className
          )}
          {...props}
        />
      </div>
      {error ? (
        <p role="alert" className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      ) : helperText ? (
        <p className="mt-1.5 text-sm text-ink-faint">{helperText}</p>
      ) : null}
    </div>
  );
});
