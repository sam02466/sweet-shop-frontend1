import { cn } from "@/lib/utils";

interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

interface RadioGroupProps {
  name: string;
  label?: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function RadioGroup({ name, label, options, value, onChange, error }: RadioGroupProps) {
  return (
    <fieldset>
      {label && <legend className="mb-2 text-sm font-semibold text-ink">{label}</legend>}
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt) => {
          const checked = value === opt.value;
          return (
            <label
              key={opt.value}
              className={cn(
                "flex cursor-pointer flex-col gap-0.5 rounded-md border-2 px-4 py-3 tap-target transition-colors",
                checked ? "border-maroon bg-maroon-tint" : "border-paper-line hover:border-gold"
              )}
            >
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name={name}
                  value={opt.value}
                  checked={checked}
                  onChange={() => onChange(opt.value)}
                  className="h-4 w-4 accent-maroon focus:outline-none focus-visible:shadow-focus"
                />
                <span className="font-semibold text-ink">{opt.label}</span>
              </span>
              {opt.description && (
                <span className="pl-6 text-sm text-ink-faint">{opt.description}</span>
              )}
            </label>
          );
        })}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}
