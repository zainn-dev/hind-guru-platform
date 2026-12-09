"use client";

import React, { useState } from "react";
import { Lock } from "lucide-react";
import { inputCls } from "./ui";

export function AdminLogin({ available }: { available: boolean }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-12">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError(null);
          const res = await fetch("/api/admin/login", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ password }),
          }).catch(() => null);
          const json = (await res?.json().catch(() => null)) as { success?: boolean; message?: string } | null;
          if (res?.ok && json?.success) window.location.reload();
          else {
            setError(json?.message ?? "Could not reach the server.");
            setBusy(false);
          }
        }}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_16px_40px_-12px_rgba(1,32,43,0.14)]"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECF8EE] text-[#1E7330]">
          <Lock className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-semibold text-[#01202B]">Admin login</h1>
          <p className="mt-1 text-[13px] text-slate-600">For The Hind Guru Academy staff only.</p>
        </div>
        {!available && (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[13px] text-amber-900">
            Admin login is not set up yet. Add ADMIN_PASSWORD and SESSION_SECRET in Vercel → Settings → Environment Variables, then redeploy.
          </p>
        )}
        <label className="block space-y-1">
          <span className="text-[13px] font-medium">Password</span>
          <input type="password" required autoComplete="current-password" className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {error && (
          <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[13px] text-rose-700">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy || !available} className="btn-primary w-full disabled:opacity-60">
          {busy ? "Checking…" : "Log in"}
        </button>
      </form>
    </div>
  );
}
