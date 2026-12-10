"use client";

import { useEffect, useState } from "react";

/**
 * "Continue with Google". Renders nothing until the server says Google sign-in is configured
 * (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET set), so the page never shows a button that fails.
 */
export function GoogleSignInButton({ label = "Continue with Google", next = "/dashboard" }: { label?: string; next?: string }) {
  const [enabled, setEnabled] = useState(false);
  const [going, setGoing] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/google/status", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { enabled?: boolean }) => alive && setEnabled(Boolean(d.enabled)))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="space-y-4">
      <a
        href={`/api/auth/google/start?next=${encodeURIComponent(next)}`}
        onClick={() => setGoing(true)}
        aria-busy={going}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#1F1F1F] shadow-sm transition hover:bg-slate-50 hover:shadow focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/30"
      >
        <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
        </svg>
        {going ? "Opening Google…" : label}
      </a>
      <div className="flex items-center gap-3 text-[12px] text-slate-500">
        <span className="h-px flex-1 bg-slate-200" />
        or
        <span className="h-px flex-1 bg-slate-200" />
      </div>
    </div>
  );
}
