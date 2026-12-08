"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, KeyRound } from "lucide-react";
import { webApi } from "../../lib/webClient";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await webApi.auth.forgotPassword(email);
    } catch {
      // Same confirmation either way — never reveal whether an account exists.
    }
    setMessage("If an account exists for this email, a password reset link has been sent. Please check your inbox.");
    setSubmitting(false);
  }

  return (
    <div className="container-page py-14 sm:py-20">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-7 sm:p-8 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.12)] space-y-6">
        <div className="space-y-3 text-center">
          <span className="mx-auto h-12 w-12 rounded-2xl bg-[#ECF8EE] text-[#2E9E44] flex items-center justify-center">
            <KeyRound className="h-6 w-6" />
          </span>
          <h1 className="text-2xl font-extrabold text-[#01202B]">Reset your password</h1>
          <p className="text-sm text-slate-500">Enter your registered email and we&apos;ll send you a reset link.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="fp-email" className="block text-xs font-bold text-slate-700 mb-1.5">Email address</label>
            <input
              id="fp-email"
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="field"
            />
          </div>
          {message && (
            <div role="status" className="flex items-start gap-2 rounded-xl bg-[#ECF8EE] border border-[#BBF7D0] p-3 text-xs font-semibold text-[#1E7330]">
              <CheckCircle2 className="h-4 w-4 shrink-0" /> {message}
            </div>
          )}
          <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-60">
            {submitting ? "Sending…" : "Send Reset Link"}
          </button>
        </form>
        <Link href="/login" className="flex items-center justify-center gap-1.5 text-sm font-bold text-[#1E7330] hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to Login
        </Link>
      </div>
    </div>
  );
}
