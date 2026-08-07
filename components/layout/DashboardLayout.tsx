"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import { Sidebar } from "./Sidebar";
import { Button } from "@/components/ui/Button";

export function DashboardLayout({ title, children }: { title: string; children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-paper-deep">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-maroon-dark px-4 py-6 lg:flex">
        <Link href="/admin/dashboard" className="mb-8 flex items-center gap-2.5 px-1.5 font-display text-lg font-semibold text-paper">
          <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
            <circle cx="13" cy="13" r="12" fill="#B8842A" />
            <circle cx="13" cy="13" r="6" fill="#FBF3DE" />
          </svg>
          New Bardhaman Admin
        </Link>
        <Sidebar className="flex-1" />
        <Link
          href="/admin/login"
          className="mt-4 flex items-center gap-3 rounded-md px-3.5 py-3 text-sm font-semibold text-paper/60 tap-target hover:bg-paper/10 hover:text-paper"
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M8 4H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3M13 14l4-4-4-4M17 10H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Log out
        </Link>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-paper-line bg-paper px-4 py-3 lg:hidden">
        <span className="font-display text-lg font-semibold text-maroon">New Bardhaman Admin</span>
        <Button
          variant="icon"
          aria-label="Open admin menu"
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen(true)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </Button>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            aria-label="Close admin menu"
            className="absolute inset-0 bg-ink/50"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-64 flex-col bg-maroon-dark px-4 py-6 animate-fade-in">
            <div className="mb-6 flex items-center justify-between px-1.5">
              <span className="font-display text-lg font-semibold text-paper">New Bardhaman Admin</span>
              <button
                aria-label="Close admin menu"
                onClick={() => setDrawerOpen(false)}
                className="tap-target rounded-full p-1.5 text-paper/70 hover:bg-paper/10"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <Sidebar onNavigate={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}

      <main className="lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
          <h1 className="mb-6 text-display-md sm:text-display-lg">{title}</h1>
          {children}
        </div>
      </main>
    </div>
  );
}
