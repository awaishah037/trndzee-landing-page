"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (signInError) {
        setError("Email or password is incorrect.");
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-white/10 bg-[#181918] px-6 py-8 text-white shadow-[0_24px_60px_rgba(0,0,0,.28)]">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--lime)]">trendzee admin</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-[var(--background)]">Welcome back.</h1>
      <p className="mt-2 text-sm text-white/50">Sign in with the administrator account created in Supabase.</p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div><label htmlFor="email" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-white/50">Email</label><input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="h-11 w-full rounded-lg border border-white/15 bg-[#101110] px-3 text-sm text-white outline-none transition-colors focus:border-[var(--lime)]" /></div>
        <div><label htmlFor="password" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-white/50">Password</label><input id="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} className="h-11 w-full rounded-lg border border-white/15 bg-[#101110] px-3 text-sm text-white outline-none transition-colors focus:border-[var(--lime)]" /></div>
        {error ? <p role="alert" className="rounded-[var(--radius-message)] border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p> : null}
        <button type="submit" disabled={loading} className="h-11 w-full rounded-lg border border-[var(--lime)] bg-[var(--lime)] text-sm font-bold text-[var(--ink)] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Signing in..." : "Sign in"}</button>
      </form>
    </div>
  );
}
