import { cn } from "@/lib/utils";

interface SpinnerProps {
  size?: "xs" | "sm" | "md" | "lg";
  tone?: "light" | "dark";
  className?: string;
  label?: string;
}

const sizeMap = { xs: 14, sm: 18, md: 24, lg: 32 };

export function Spinner({ size = "md", tone = "dark", className, label = "Loading" }: SpinnerProps) {
  const px = sizeMap[size];
  return (
    <span
      role="status"
      aria-label={label}
      className={cn("inline-block animate-spin-slow", className)}
      style={{ width: px, height: px }}
    >
      <svg viewBox="0 0 24 24" fill="none" width={px} height={px}>
        <circle
          cx="12"
          cy="12"
          r="9.5"
          stroke={tone === "light" ? "rgba(251,243,222,0.35)" : "rgba(43,24,16,0.15)"}
          strokeWidth="3"
        />
        <path
          d="M21.5 12a9.5 9.5 0 0 0-9.5-9.5"
          stroke={tone === "light" ? "#FBF3DE" : "#7A1D2B"}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}
