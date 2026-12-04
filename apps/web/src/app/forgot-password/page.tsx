"use client";

import React, { useState } from "react";
import Link from "next/link";
import { webApi } from "../../lib/webClient";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await webApi.auth.forgotPassword(email);
      setMessage(res.data.demoHint);
    } catch {
      setMessage("Demo mode: Password reset emails require SMTP configuration in apps/api/.env.");
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="glass-card rounded-3xl p-8 space-y-5">
        <h1 className="text-2xl font-extrabold text-[#101828]">Reset Password</h1>
        <p className="text-xs text-slate-600">Enter your registered email address.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="student@hindguru.demo"
            className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
          />
          {message && (
            <div className="rounded-xl bg-[#EAF5FF] p-3 text-xs font-semibold text-[#363C7A]">{message}</div>
          )}
          <button type="submit" className="w-full rounded-2xl bg-[#363C7A] py-3 text-sm font-extrabold text-white">
            Request Reset Link
          </button>
        </form>
        <Link href="/login" className="block text-center text-xs font-bold text-[#363C7A]">
          ← Back to Login
        </Link>
      </div>
    </div>
  );
}
