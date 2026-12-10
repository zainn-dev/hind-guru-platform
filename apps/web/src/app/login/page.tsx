"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, Hash, Lock } from "lucide-react";
import { AuthShowcasePanel } from "../../components/AuthShowcasePanel";
import { useContact } from "../../components/SiteContentProvider";
import { GoogleSignInButton } from "../../components/GoogleSignInButton";

const GOOGLE_ERRORS: Record<string, string> = {
  google_cancelled: "Google sign-in was cancelled.",
  google_expired: "The Google sign-in took too long. Please try again.",
  google_failed: "Could not sign in with Google. Please try again.",
  google_unavailable: "Login is not available right now. Please try again in a few minutes.",
  google_off: "Google sign-in is being set up and will be available soon. Please use your roll number and PIN for now.",
};

/** Student & parent portal login: roll number + PIN given by the academy at admission. */
export default function LoginPage() {
  const router = useRouter();
  const { phone: ADMISSIONS_PHONE, tel } = useContact();
  const [rollNo, setRollNo] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // errors sent back by /api/auth/google/callback as ?error=…
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("error");
    if (code && GOOGLE_ERRORS[code]) setError(GOOGLE_ERRORS[code]);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/student/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ rollNo: rollNo.trim(), pin: pin.trim() }),
      });
      const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (!res.ok || !json?.success) {
        setError(json?.message ?? "Login failed. Please try again.");
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Could not reach the server. Check your internet connection.");
    } finally {
      setLoading(false);
    }
  }

  const input =
    "w-full rounded-xl border border-slate-300 bg-white py-2.5 text-sm text-[#01202B] focus:border-[#2E9E44] focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/20";

  return (
    <div className="container-page !max-w-6xl py-8 sm:py-12 lg:min-h-[calc(100vh-96px)] flex items-center">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <AuthShowcasePanel mode="login" />
        </div>

        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[420px] space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_16px_40px_-12px_rgba(1,32,43,0.14)] sm:p-7"
          >
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#1E7330]">Student &amp; Parent Portal</p>
              <h1 className="text-2xl font-semibold text-[#01202B]">Log in</h1>
              <p className="text-[13px] text-slate-600">
                See attendance, test marks and batch rank. Parents use their child&apos;s roll number and PIN.
              </p>
            </div>

            <GoogleSignInButton />

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="login-roll" className="block text-[13px] font-medium text-[#01202B]">
                  Roll number
                </label>
                <div className="relative">
                  <Hash className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="login-roll"
                    required
                    autoComplete="username"
                    autoCapitalize="characters"
                    placeholder="e.g. HG2027-104"
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    className={`${input} pl-10 pr-4 uppercase placeholder:normal-case`}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="login-pin" className="block text-[13px] font-medium text-[#01202B]">
                  PIN
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id="login-pin"
                    type={showPin ? "text" : "password"}
                    required
                    inputMode="numeric"
                    autoComplete="current-password"
                    placeholder="4–8 digit PIN"
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 8))}
                    className={`${input} pl-10 pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin((v) => !v)}
                    aria-label={showPin ? "Hide PIN" : "Show PIN"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#1E7330]"
                  >
                    {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] font-medium text-rose-700">
                  {error}
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-70">
                {loading ? "Logging in…" : "Log in"} <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="text-[12.5px] leading-relaxed text-slate-600">
              Roll number and PIN are given by the academy at admission. Forgot your PIN? Call{" "}
              <a href={tel} className="font-medium text-[#1E7330] underline">
                {ADMISSIONS_PHONE}
              </a>
              .
            </p>

            <div className="border-t border-slate-200 pt-4 text-center text-[13px] text-slate-600">
              Not a Hind Guru student yet?{" "}
              <Link href="/scholarship#register" className="font-semibold text-[#1E7330] hover:underline">
                Register for HGST →
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
