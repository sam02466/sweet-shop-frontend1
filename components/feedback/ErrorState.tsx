import { Button } from "@/components/ui/Button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
}

/** Covers Network Error / Payment Failed / Session Expired style states —
 *  always a clear message plus a recovery action (UI spec §18). */
export function ErrorState({
  title = "Something went wrong",
  description = "That didn't work. Please try again.",
  retryLabel = "Try again",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-danger/30 bg-danger-tint px-6 py-14 text-center">
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <circle cx="22" cy="22" r="19" stroke="#B23A3A" strokeWidth="2" />
        <path d="M22 14v11" stroke="#B23A3A" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="22" cy="30" r="1.6" fill="#B23A3A" />
      </svg>
      <p className="font-display text-display-sm text-danger">{title}</p>
      <p className="max-w-sm text-sm text-danger/80">{description}</p>
      {onRetry && (
        <Button variant="danger" onClick={onRetry} className="mt-2">
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
