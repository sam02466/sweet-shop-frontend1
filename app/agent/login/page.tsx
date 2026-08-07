"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

/**
 * Agent login — UI only, same mocked pattern as /admin/login: validates
 * presence client-side, then navigates straight in. The real backend
 * (POST /api/agent/login) already exists with its own JWT cookie,
 * separate from admin's — see the backend README's "Delivery Agent + QR
 * handover" section. Task 4 wires handleSubmit up to it.
 */
export default function AgentLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("Enter both a username and password.");
      return;
    }
    setError(null);
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 500));
    router.push("/agent/deliveries");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-maroon px-4 py-12">
      <Card className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <svg width="40" height="40" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="mb-3">
            <circle cx="13" cy="13" r="12" fill="#7A1D2B" />
            <circle cx="13" cy="13" r="6" fill="#B8842A" />
          </svg>
          <h1 className="font-display text-xl">Delivery Agent Login</h1>
          <p className="mt-1 text-sm text-ink-faint">Sign in to see your assigned deliveries.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            label="Username"
            required
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}
          <Button type="submit" fullWidth loading={submitting}>
            Log in
          </Button>
        </form>
      </Card>
    </div>
  );
}
