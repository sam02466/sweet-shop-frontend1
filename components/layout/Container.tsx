import { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ children, className, ...props }: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return (
    <div className={cn("container-shop", className)} {...props}>
      {children}
    </div>
  );
}

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  band?: "paper" | "paper-deep" | "maroon";
}

const bandClasses = {
  paper: "bg-paper text-ink",
  "paper-deep": "bg-paper-deep text-ink",
  maroon: "bg-maroon text-paper",
};

export function Section({ children, className, band = "paper", ...props }: SectionProps) {
  return (
    <section className={cn("py-14 sm:py-18", bandClasses[band], className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  align?: "left" | "center";
}

export function SectionHeader({ eyebrow, title, subtitle, action, align = "left" }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center"
      )}
    >
      <div className={align === "center" ? "mx-auto max-w-xl" : ""}>
        {eyebrow && (
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
            {eyebrow}
          </p>
        )}
        <h2 className="text-display-md sm:text-display-lg">{title}</h2>
        {subtitle && <p className="mt-2 text-ink-soft">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
