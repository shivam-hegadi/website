"use client";

import Container from "@/components/Container";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Something went wrong.");
        return;
      }
      const next = searchParams.get("next") || "/admin";
      router.push(next);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-2">Login</h1>
      <p className="text-inklight text-sm mb-6">
        Admin access for editing projects and articles.
      </p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="password" className="font-sans text-xs text-inklight block mb-1">
            admin password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-line bg-paper px-3 py-2 text-sm rounded-sm focus:outline-none focus:border-accent"
            autoFocus
          />
        </div>
        {error && <p className="text-sm text-accent">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full border border-ink px-4 py-2 rounded-sm font-sans text-sm hover:bg-ink hover:text-paper transition-colors disabled:opacity-50"
        >
          {loading ? "checking..." : "log in"}
        </button>
      </form>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Container>
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
    </Container>
  );
}
