"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ExamCategory } from "@hind-guru/types";
import { saveSession, webApi } from "../../lib/webClient";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [targetExam, setTargetExam] = useState<ExamCategory>("NEET");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await webApi.auth.register({ name, email, phone, password, targetExam });
      saveSession({
        user: res.data.user,
        accessToken: res.data.tokens.accessToken,
        refreshToken: res.data.tokens.refreshToken,
      });
      router.push("/dashboard");
    } catch (err) {
      if (err instanceof Error && err.message.includes("already exists")) {
        setError(err.message);
        return;
      }
      // Offline demo fallback
      saveSession({
        user: {
          id: `usr-${Date.now()}`,
          name,
          email,
          phone,
          role: "STUDENT",
          verifiedEmail: false,
          targetExam,
          isDemo: true,
          createdAt: new Date().toISOString(),
        },
        accessToken: "demo-offline-token",
        refreshToken: "demo-offline-refresh",
      });
      router.push("/dashboard");
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="glass-card rounded-3xl p-8 space-y-6">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-extrabold text-[#101828]">Student Registration</h1>
          <p className="text-xs text-slate-600">Join The Hind Guru Academy learning ecosystem</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            placeholder="Full Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
          />
          <input
            required
            type="email"
            placeholder="Email Address *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
          />
          <input
            placeholder="Mobile Number (+91...)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
          />
          <select
            aria-label="Target Exam"
            value={targetExam}
            onChange={(e) => setTargetExam(e.target.value as ExamCategory)}
            className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#363C7A]"
          >
            <option value="NEET">NEET-UG (Medical)</option>
            <option value="IIT_JEE">IIT-JEE (Mains & Advanced)</option>
            <option value="FOUNDATION">Foundation (Class 8–10)</option>
            <option value="CUET_CLAT">CUET & CLAT</option>
            <option value="UPSC">UPSC Civil Services</option>
          </select>
          <input
            required
            minLength={8}
            type="password"
            placeholder="Create Password (min 8 chars) *"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
          />
          {error && <div className="text-xs font-semibold text-rose-600">{error}</div>}
          <button
            type="submit"
            className="w-full rounded-2xl bg-[#363C7A] py-3 text-sm font-extrabold text-white hover:bg-[#242856]"
          >
            Create Account
          </button>
        </form>

        <div className="text-center text-xs font-semibold">
          Already registered?{" "}
          <Link href="/login" className="text-[#363C7A] hover:underline">
            Sign in here
          </Link>
        </div>
      </div>
    </div>
  );
}
