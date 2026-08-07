"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "grid" as const },
  { href: "/admin/products", label: "Products", icon: "box" as const },
  { href: "/admin/orders", label: "Orders", icon: "list" as const },
  { href: "/admin/agents", label: "Agents", icon: "bike" as const },
  { href: "/admin/customers", label: "Customers", icon: "users" as const },
];

export function Sidebar({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className={className}>
      <ul className="flex flex-col gap-1">
        {LINKS.map((link) => {
          const active = pathname?.startsWith(link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3.5 py-3 text-sm font-semibold tap-target transition-colors",
                  active ? "bg-maroon text-paper" : "text-paper/75 hover:bg-paper/10 hover:text-paper"
                )}
              >
                <Icon name={link.icon} />
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function Icon({ name }: { name: "grid" | "box" | "list" | "bike" | "users" }) {
  const paths: Record<string, string> = {
    grid: "M3 3h6v6H3zM11 3h6v6h-6zM3 11h6v6H3zM11 11h6v6h-6z",
    box: "M3 6l7-3 7 3-7 3-7-3zM3 6v8l7 3M17 6v8l-7 3M3 6l7 3",
    list: "M4 5h12M4 10h12M4 15h8",
    bike: "M5 15a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM15 15a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM5 12.5l3-5h3l2 4M8 7.5h4",
    users: "M7 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM2.5 16c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5M13.5 9a2.2 2.2 0 1 0 0-4.4M17.5 16c0-2.2-1.6-4-3.8-4.4",
  };
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0">
      <path d={paths[name]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
