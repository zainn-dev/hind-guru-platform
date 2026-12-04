"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { saveSession, webApi } from "../../lib/webClient";
import type { UserRole } from "@hind-guru/types";

const DEMO_ACCOUNTS: Array<{ label: string; email: string; role: UserRole; redirect: string }> = [
  { label: "Demo Student", email: "student@hindguru.demo", role: "STUDENT", redirect: "/dashboard" },
  { label: "Demo Faculty", email: "faculty@hindguru.demo", role: "FACULTY", redirect: "/faculty-portal" },
  { label: "Demo Admin", email: "admin@hindguru.demo", role: "ADMIN", redirect: "/admin" },
  { label: "Demo Super Admin", email: "superadmin@hindguru.demo", role: "SUPER_ADMIN", redirect: "/admin" },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("student@hindguru.demo");
  const [password, setPassword] = useState("HindGuru@2026");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function performLogin(targetEmail: string, targetPass: string, redirectTo?: string) {
    setError(null);
    setLoading(true);
    try {
      const res = await webApi.auth.login({ email: targetEmail, password: targetPass });
      saveSession({
        user: res.data.user,
        accessToken: res.data.tokens.accessToken,
        refreshToken: res.data.tokens.refreshToken,
      });
      const dest =
        redirectTo ||
        (res.data.user.role === "ADMIN" || res.data.user.role === "SUPER_ADMIN"
          ? "/admin"
          : res.data.user.role === "FACULTY"
          ? "/faculty-portal"
          : "/dashboard");
      router.push(dest);
    } catch {
      // Offline demo fallback if API server is not started
      const demo = DEMO_ACCOUNTS.find((d) => d.email === targetEmail);
      if (demo) {
        saveSession({
          user: {
            id: `usr-${demo.role.toLowerCase()}`,
            name: `${demo.label} (Offline Preview)`,
            email: demo.email,
            role: demo.role,
            verifiedEmail: true,
            isDemo: true,
            createdAt: new Date().toISOString(),
          },
          accessToken: "demo-offline-token",
          refreshToken: "demo-offline-refresh",
        });
        router.push(demo.redirect);
      } else {
        setError("Could not reach API server or invalid credentials.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="glass-card rounded-3xl p-8 space-y-6">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-extrabold text-[#101828]">Welcome Back</h1>
          <p className="text-xs text-slate-600">Sign in to your Hind Guru Academy portal</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void performLogin(email, password);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-[#363C7A] mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#363C7A] mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
            />
          </div>
          {error && <div className="text-xs font-semibold text-rose-600">{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-[#363C7A] py-3 text-sm font-extrabold text-white hover:bg-[#242856]"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="flex items-center justify-between text-xs font-semibold">
          <Link href="/forgot-password" className="text-[#363C7A] hover:underline">
            Forgot Password?
          </Link>
          <Link href="/register" className="text-[#363C7A] hover:underline">
            Create Student Account →
          </Link>
        </div>

        <div className="pt-4 border-t border-[#363C7A]/10 space-y-2.5">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 text-center">
            1-Click Demo Role Access
          </div>
          <div className="grid grid-cols-2 gap-2">
            {DEMO_ACCOUNTS.map((d) => (
              <button
                key={d.email}
                type="button"
                onClick={() => void performLogin(d.email, "HindGuru@2026", d.redirect)}
                className="rounded-xl border border-[#363C7A]/20 bg-white/80 py-2 px-3 text-xs font-bold text-[#363C7A] hover:bg-[#363C7A] hover:text-white transition"
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
