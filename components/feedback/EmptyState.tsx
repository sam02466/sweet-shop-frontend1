import { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
}

const defaultIcon = (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="21" stroke="#E2D2A8" strokeWidth="2" />
    <path d="M16 20c2.5-4 13.5-4 16 0M17 29c3.5 3 10.5 3 14 0" stroke="#B8842A" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-paper-line px-6 py-14 text-center">
      {icon ?? defaultIcon}
      <p className="font-display text-display-sm text-ink">{title}</p>
      {description && <p className="max-w-sm text-sm text-ink-faint">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
