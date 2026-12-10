"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, GraduationCap, Lock, Mail, Phone, User as UserIcon } from "lucide-react";
import type { ExamCategory, User } from "@hind-guru/types";
import { AuthShowcasePanel } from "../../components/AuthShowcasePanel";
import { GoogleSignInButton } from "../../components/GoogleSignInButton";
import { saveLocalRegisteredUser, saveSession, webApi } from "../../lib/webClient";

const EXAM_OPTIONS: Array<{ value: ExamCategory; label: string }> = [
  { value: "NEET", label: "NEET-UG (Medical)" },
  { value: "IIT_JEE", label: "IIT-JEE (Mains & Advanced)" },
  { value: "FOUNDATION", label: "Foundation (Class 8–10)" },
  { value: "CUET_CLAT", label: "CUET & CLAT" },
  { value: "UPSC", label: "UPSC Civil Services" },
];

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [targetExam, setTargetExam] = useState<ExamCategory>("NEET");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await webApi.auth.register({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        targetExam,
      });
      saveLocalRegisteredUser(res.data.user, password);
      saveSession({
        user: res.data.user,
        accessToken: res.data.tokens.accessToken,
        refreshToken: res.data.tokens.refreshToken,
      });
      router.push("/dashboard");
    } catch (err) {
      if (err instanceof Error && err.message.includes("already exists")) {
        setError(err.message);
        setLoading(false);
        return;
      }
      // Local registration fallback when backend API isn't running separately
      const localUser: User = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        role: "STUDENT",
        verifiedEmail: false,
        targetExam,
        isDemo: false,
        createdAt: new Date().toISOString(),
      };
      saveLocalRegisteredUser(localUser, password);
      saveSession({
        user: localUser,
        accessToken: "local-session-token",
        refreshToken: "local-refresh-token",
      });
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-page !max-w-6xl py-8 sm:py-12 lg:min-h-[calc(100vh-96px)] flex items-center">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left: animated 2D illustration panel */}
        <div className="lg:col-span-7 order-2 lg:order-1">
          <AuthShowcasePanel mode="register" />
        </div>

        {/* Right: Compact Right-Aligned Registration Card */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card rounded-2xl p-5 sm:p-6 w-full max-w-[430px] space-y-3.5 shadow-[0_24px_60px_-14px_rgba(46,158,68,0.18)]"
          >
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 rounded-2xl bg-[#2E9E44]/[0.08] p-1 border border-[#2E9E44]/10">
              <Link
                href="/login"
                className="rounded-xl py-2 text-center text-xs font-extrabold text-[#1E7330] hover:bg-white/60 transition"
              >
                Sign In
              </Link>
              <div className="rounded-xl bg-[#2E9E44] py-2 text-center text-xs font-extrabold text-white shadow-sm">
                Create Account
              </div>
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl font-extrabold text-[#01202B] tracking-tight">
                Student Registration
              </h1>
              <p className="text-xs text-[#667085]">
                Register for courses, mock test series & scholarship screening.
              </p>
            </div>

            <GoogleSignInButton label="Sign up with Google" />

            <form onSubmit={handleSubmit} className="space-y-2.5">
              <div className="space-y-1">
                <label htmlFor="reg-name" className="block text-xs font-bold text-[#1E7330]">
                  Full Name *
                </label>
                <div className="relative">
                  <UserIcon className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-name"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[#2E9E44]/20 bg-white pl-10 pr-4 py-2 text-sm text-[#01202B] focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/25"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="reg-email" className="block text-xs font-bold text-[#1E7330]">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-email"
                    required
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#2E9E44]/20 bg-white pl-10 pr-4 py-2 text-sm text-[#01202B] focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/25"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label htmlFor="reg-phone" className="block text-xs font-bold text-[#1E7330]">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="reg-phone"
                      type="tel"
                      placeholder="+91 98..."
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#2E9E44]/20 bg-white pl-10 pr-3 py-2 text-sm text-[#01202B] focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/25"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="reg-exam" className="block text-xs font-bold text-[#1E7330]">
                    Target Exam
                  </label>
                  <div className="relative">
                    <GraduationCap className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="reg-exam"
                      aria-label="Target Exam"
                      value={targetExam}
                      onChange={(e) => setTargetExam(e.target.value as ExamCategory)}
                      className="w-full rounded-xl border border-[#2E9E44]/20 bg-white pl-9 pr-3 py-2 text-sm font-semibold text-[#1E7330] focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/25"
                    >
                      {EXAM_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="reg-password" className="block text-xs font-bold text-[#1E7330]">
                  Create Password *
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-password"
                    required
                    minLength={8}
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Minimum 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#2E9E44]/20 bg-white pl-10 pr-11 py-2 text-sm text-[#01202B] focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/25"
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
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2 text-xs font-semibold text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2E9E44] py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(46,158,68,0.28)] hover:bg-[#1E7330] transition disabled:opacity-70"
              >
                <span>{loading ? "Creating Account..." : "Create Account"}</span>
                <ArrowRight className="h-4 w-4 text-[#FFD447]" />
              </button>
            </form>

            <div className="pt-2 border-t border-[#2E9E44]/10 text-center text-xs text-slate-600 font-medium">
              Already registered?{" "}
              <Link href="/login" className="font-extrabold text-[#1E7330] hover:underline">
                Sign in here →
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
