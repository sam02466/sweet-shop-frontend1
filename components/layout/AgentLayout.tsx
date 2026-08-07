import Link from "next/link";

export function AgentLayout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper-deep">
      <header className="sticky top-0 z-30 border-b border-paper-line bg-maroon text-paper">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3.5">
          <span className="font-display text-lg font-semibold">New Bardhaman — Agent</span>
          <Link href="/agent/login" className="text-sm text-paper/70 hover:text-paper">
            Log out
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-4 py-6">
        <h1 className="mb-5 text-display-sm">{title}</h1>
        {children}
      </main>
    </div>
  );
}
