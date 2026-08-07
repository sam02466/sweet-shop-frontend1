import { TextareaHTMLAttributes, forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, helperText, error, id, className, rows = 4, required, ...props },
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
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        required={required}
        aria-invalid={!!error || undefined}
        className={cn(
          "w-full rounded-md border bg-paper px-3.5 py-2.5 text-base text-ink placeholder:text-ink-faint",
          "focus:outline-none focus-visible:shadow-focus",
          error ? "border-danger" : "border-paper-line",
          className
        )}
        {...props}
      />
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
