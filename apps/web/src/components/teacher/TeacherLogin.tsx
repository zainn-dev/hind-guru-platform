"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BellRing, Eye, EyeOff, Loader2, Lock, Mail, MessageSquare, Send, ShieldCheck, Users } from "lucide-react";
import { BrandLogo } from "../BrandLogo";
import { AdminCharacter, FloatCard } from "../admin/AdminLogin";

/** /teacher login: email + password the admin created in Admin → Teacher logins. */
export function TeacherLogin({ available }: { available: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await fetch("/api/teacher/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password }),
    }).catch(() => null);
    const json = (await res?.json().catch(() => null)) as { success?: boolean; message?: string } | null;
    if (res?.ok && json?.success) window.location.reload();
    else {
      setError(json?.message ?? "Could not reach the server.");
      setBusy(false);
    }
  }

  const inputCls =
    "w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-10 pr-12 text-[15px] text-[#01202B] outline-none transition focus:border-[#2E9E44] focus:bg-white focus:ring-4 focus:ring-[#2E9E44]/15";

  return (
    <div className="grid min-h-[100dvh] lg:grid-cols-[1.05fr_1fr]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#01202B] via-[#0B3D2A] to-[#2E9E44] px-6 pb-0 pt-6 text-white sm:px-10 lg:px-14 lg:pt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#FFD447]/15 blur-3xl" />

        <div className="relative flex items-center justify-between">
          <BrandLogo white className="h-8 w-auto min-w-0 sm:h-10" />
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            <MessageSquare className="h-3.5 w-3.5 text-[#FFD447]" /> Teacher inbox
          </span>
        </div>

        <div className="relative mt-6 max-w-md lg:mt-14">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[40px]">
            Your students are <span className="text-[#FFD447]">asking.</span>
          </h2>
          <p className="mt-2 hidden text-sm text-white/80 sm:block lg:text-base">
            Read every Guru Connect question sent to you and reply in one place. You get an email the moment a student writes.
          </p>
        </div>

        <div className="relative mx-auto mt-2 w-full max-w-[300px] sm:max-w-[380px] lg:mt-6 lg:max-w-[460px]">
          <AdminCharacter className="relative z-[1] block h-auto w-full" />
          <FloatCard icon={MessageSquare} label="Questions" className="hg-admin-bob left-0 top-[18%] z-[2]" />
          <FloatCard icon={BellRing} label="Email alerts" className="hg-admin-bob-2 right-0 top-[8%] z-[2]" />
          <FloatCard icon={Send} label="Quick reply" className="hg-admin-bob-3 -left-4 top-[52%] z-[2]" />
          <FloatCard icon={Users} label="Students" className="hg-admin-bob right-[-8px] top-[44%] z-[2]" />
        </div>
      </section>

      <section className="flex items-center justify-center bg-white px-5 py-10 sm:px-10">
        <div className="w-full max-w-[400px]">
          <div className="hidden lg:block">
            <BrandLogo />
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECF8EE] text-[#1E7330] lg:mt-10">
            <MessageSquare className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-[28px] font-extrabold leading-tight text-[#01202B]">Teacher login</h1>
          <p className="mt-1.5 text-sm text-slate-600">Use the email and password the academy gave you.</p>

          {!available && (
            <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-[13px] text-amber-900">
              Teacher login is not set up yet. Please contact the academy admin.
            </p>
          )}

          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-[13px] font-bold text-slate-700">Email</span>
              <span className="relative mt-1.5 block">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  autoFocus
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={inputCls}
                />
              </span>
            </label>
            <label className="block">
              <span className="text-[13px] font-bold text-slate-700">Password</span>
              <span className="relative mt-1.5 block">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={show ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>

            {error && (
              <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] text-rose-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy || !available}
              className="btn-primary inline-flex w-full items-center justify-center gap-2 py-3.5 text-[15px] disabled:opacity-60"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {busy ? "Checking…" : "Open my inbox"}
            </button>
          </form>

          <p className="mt-4 text-[12.5px] text-slate-500">Forgot your password? Ask the academy admin to set a new one.</p>

          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5 text-[13px]">
            <Link href="/" className="inline-flex items-center gap-1.5 font-semibold text-[#1E7330] hover:underline">
              <ArrowLeft className="h-4 w-4" /> Back to website
            </Link>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5" /> Teachers only
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
