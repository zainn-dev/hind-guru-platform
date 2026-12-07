"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { AuthShowcasePanel } from "../../components/AuthShowcasePanel";
import { findLocalRegisteredUser, saveSession, webApi } from "../../lib/webClient";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await webApi.auth.login({ email: email.trim(), password });
      saveSession({
        user: res.data.user,
        accessToken: res.data.tokens.accessToken,
        refreshToken: res.data.tokens.refreshToken,
      });
      const dest =
        res.data.user.role === "ADMIN" || res.data.user.role === "SUPER_ADMIN"
          ? "/admin"
          : res.data.user.role === "FACULTY"
          ? "/faculty-portal"
          : "/dashboard";
      router.push(dest);
    } catch (err) {
      // Check locally registered accounts if API backend is not reachable
      const localUser = findLocalRegisteredUser(email, password);
      if (localUser) {
        saveSession({
          user: localUser,
          accessToken: "local-session-token",
          refreshToken: "local-refresh-token",
        });
        router.push("/dashboard");
        return;
      }

      if (err instanceof Error && !err.message.toLowerCase().includes("fetch")) {
        setError(err.message);
      } else {
        setError("Account not found or incorrect password. New student? Create your account below.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-3 lg:py-4 min-h-[calc(100vh-125px)] flex items-center">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Compact Animated 2D Campus & Scholar Showcase */}
        <div className="lg:col-span-6 order-2 lg:order-1">
          <AuthShowcasePanel mode="login" />
        </div>

        {/* Right: Compact Right-Aligned Sign-In Card */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end items-center">
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-[26px] p-5 sm:p-7 w-full max-w-[420px] space-y-4 shadow-[0_24px_60px_-14px_rgba(46,158,68,0.18)]"
          >
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 rounded-2xl bg-[#2E9E44]/8 p-1 border border-[#2E9E44]/10">
              <div className="rounded-xl bg-[#2E9E44] py-2 text-center text-xs font-extrabold text-white shadow-sm">
                Sign In
              </div>
              <Link
                href="/register"
                className="rounded-xl py-2 text-center text-xs font-extrabold text-[#1E7330] hover:bg-white/60 transition"
              >
                Create Account
              </Link>
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl font-extrabold text-[#162230] tracking-tight">
                Sign in to Portal
              </h1>
              <p className="text-xs text-[#667085]">
                Enter your registered email and password to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="login-email" className="block text-xs font-bold text-[#1E7330]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#2E9E44]/20 bg-white pl-10 pr-4 py-2.5 text-sm text-[#162230] focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/25"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="login-password" className="block text-xs font-bold text-[#1E7330]">
                    Password
                  </label>
                  <Link href="/forgot-password" className="text-[11px] font-bold text-[#1E7330] hover:underline">
                    Forgot Password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#2E9E44]/20 bg-white pl-10 pr-11 py-2.5 text-sm text-[#162230] focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/25"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1E7330] p-1"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2E9E44] py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(46,158,68,0.28)] hover:bg-[#1E7330] transition disabled:opacity-70"
              >
                <span>{loading ? "Signing in..." : "Sign In"}</span>
                <ArrowRight className="h-4 w-4 text-[#FFD447]" />
              </button>
            </form>

            <div className="pt-3 border-t border-[#2E9E44]/10 text-center text-xs text-slate-600 font-medium">
              New to The Hind Guru Academy?{" "}
              <Link href="/register" className="font-extrabold text-[#1E7330] hover:underline">
                Create Student Account →
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
