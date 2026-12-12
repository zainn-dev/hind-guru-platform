"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarCheck, Eye, EyeOff, Inbox, Loader2, Lock, MessageSquare, ShieldCheck, Trophy } from "lucide-react";
import { BrandLogo } from "../BrandLogo";

/** Flat 2D "admin" character holding a tablet with a dashboard on it (pure SVG, no image file). */
export function AdminCharacter({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 420" className={className} role="img" aria-label="Illustration of the academy admin with a dashboard tablet">
      <defs>
        <linearGradient id="hgBlazer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E4A5C" />
          <stop offset="1" stopColor="#01202B" />
        </linearGradient>
        <linearGradient id="hgScreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ECF8EE" />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <clipPath id="hgBust">
          <rect x="0" y="0" width="400" height="420" rx="0" />
        </clipPath>
      </defs>

      {/* halo */}
      <circle cx="200" cy="230" r="170" fill="#FFFFFF" opacity="0.06" />
      <circle cx="200" cy="230" r="128" fill="#FFFFFF" opacity="0.07" />
      <circle cx="200" cy="230" r="86" fill="#FFD447" opacity="0.12" />

      <g clipPath="url(#hgBust)">
        {/* body / blazer */}
        <path d="M84 420 C86 340 118 300 162 288 L238 288 C282 300 314 340 316 420 Z" fill="url(#hgBlazer)" />
        {/* shirt */}
        <path d="M168 288 L200 350 L232 288 Z" fill="#FFFFFF" />
        <path d="M193 300 L200 312 L207 300 L204 352 L200 360 L196 352 Z" fill="#2E9E44" />
        {/* lapels */}
        <path d="M162 288 L200 366 L178 300 Z" fill="#0A3644" />
        <path d="M238 288 L200 366 L222 300 Z" fill="#0A3644" />
        {/* pocket square */}
        <path d="M120 346 L146 346 L142 356 L124 356 Z" fill="#FFD447" />

        {/* neck */}
        <rect x="182" y="244" width="36" height="52" rx="14" fill="#C98A62" />
        <path d="M182 262 C192 274 208 274 218 262 L218 276 C208 286 192 286 182 276 Z" fill="#B57650" />

        {/* ears */}
        <ellipse cx="150" cy="206" rx="10" ry="14" fill="#D3956C" />
        <ellipse cx="250" cy="206" rx="10" ry="14" fill="#D3956C" />
        {/* head */}
        <ellipse cx="200" cy="200" rx="50" ry="58" fill="#DDA07A" />
        {/* hair */}
        <path
          d="M148 202 C140 150 170 124 206 126 C244 128 262 156 254 204 C250 184 240 170 222 164 C204 158 188 170 172 168 C160 168 152 182 148 202 Z"
          fill="#24170F"
        />
        {/* beard line (short, neat) */}
        <path d="M156 218 C160 252 180 262 200 262 C220 262 240 252 244 218 C238 240 222 250 200 250 C178 250 162 240 156 218 Z" fill="#2E1E14" opacity="0.85" />

        {/* glasses */}
        <circle cx="180" cy="206" r="15" fill="#FFFFFF" fillOpacity="0.22" stroke="#01202B" strokeWidth="3" />
        <circle cx="220" cy="206" r="15" fill="#FFFFFF" fillOpacity="0.22" stroke="#01202B" strokeWidth="3" />
        <path d="M195 205 Q200 201 205 205" stroke="#01202B" strokeWidth="3" fill="none" />
        {/* eyes */}
        <circle cx="180" cy="207" r="3.6" fill="#01202B" />
        <circle cx="220" cy="207" r="3.6" fill="#01202B" />
        <circle cx="181.4" cy="205.6" r="1.1" fill="#FFFFFF" />
        <circle cx="221.4" cy="205.6" r="1.1" fill="#FFFFFF" />
        {/* brows */}
        <path d="M166 186 Q179 179 192 185" stroke="#24170F" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M208 185 Q221 179 234 186" stroke="#24170F" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* nose + smile */}
        <path d="M200 212 Q195 226 203 228" stroke="#B57650" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M186 238 Q200 248 214 238" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* cheeks */}
        <circle cx="166" cy="228" r="7" fill="#E8826B" opacity="0.3" />
        <circle cx="234" cy="228" r="7" fill="#E8826B" opacity="0.3" />

        {/* left arm across, holding the tablet */}
        <path d="M118 330 C108 372 150 396 196 392 L200 372 C168 372 146 360 146 336 Z" fill="#0E4A5C" />
        {/* tablet */}
        <g transform="rotate(-7 268 356)">
          <rect x="206" y="312" width="132" height="92" rx="12" fill="#01202B" />
          <rect x="213" y="319" width="118" height="78" rx="7" fill="url(#hgScreen)" />
          {/* mini dashboard */}
          <rect x="220" y="326" width="40" height="7" rx="3.5" fill="#1E7330" />
          <rect x="220" y="338" width="26" height="5" rx="2.5" fill="#94A3B8" />
          <rect x="222" y="372" width="10" height="18" rx="2" fill="#2E9E44" />
          <rect x="237" y="362" width="10" height="28" rx="2" fill="#2E9E44" />
          <rect x="252" y="354" width="10" height="36" rx="2" fill="#FFD447" />
          <rect x="267" y="366" width="10" height="24" rx="2" fill="#2E9E44" />
          <circle cx="309" cy="352" r="15" fill="none" stroke="#E2E8F0" strokeWidth="6" />
          <path d="M309 337 A15 15 0 0 1 322 359" fill="none" stroke="#2E9E44" strokeWidth="6" strokeLinecap="round" />
          <rect x="292" y="377" width="32" height="5" rx="2.5" fill="#CBD5E1" />
        </g>
        {/* hands */}
        <ellipse cx="204" cy="384" rx="13" ry="11" fill="#DDA07A" />
        <ellipse cx="334" cy="350" rx="11" ry="13" fill="#DDA07A" />
        {/* right sleeve */}
        <path d="M282 300 C318 316 338 334 340 352 L324 360 C318 344 300 334 286 330 Z" fill="#0E4A5C" />
      </g>
    </svg>
  );
}

export function FloatCard({ icon: Icon, label, className }: { icon: React.ElementType; label: string; className: string }) {
  return (
    <div
      className={`absolute hidden sm:flex items-center gap-2 rounded-2xl bg-white/95 px-3 py-2 text-[12.5px] font-bold text-[#01202B] shadow-[0_12px_30px_-10px_rgba(0,0,0,0.45)] ${className}`}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ECF8EE] text-[#1E7330]">
        <Icon className="h-4 w-4" />
      </span>
      {label}
    </div>
  );
}

export function AdminLogin({ available }: { available: boolean }) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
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
  }

  return (
    <div className="grid min-h-[100dvh] lg:grid-cols-[1.05fr_1fr]">
      {/* ---------- Left: brand + character ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2E9E44] via-[#1E7330] to-[#01202B] px-6 pt-6 pb-0 text-white sm:px-10 lg:px-14 lg:pt-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFD447]/20 blur-3xl" />

        <div className="relative flex items-center justify-between">
          <BrandLogo white className="h-8 w-auto min-w-0 sm:h-10" />
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5 text-[#FFD447]" /> Admin console
          </span>
        </div>

        <div className="relative mt-6 max-w-md lg:mt-14">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-[40px]">
            Run the academy <span className="text-[#FFD447]">from one place.</span>
          </h2>
          <p className="mt-2 hidden text-sm text-white/80 sm:block lg:text-base">
            Leads, student messages, tests, attendance, results and the website — all in your dashboard.
          </p>
        </div>

        <div className="relative mx-auto mt-2 w-full max-w-[300px] sm:max-w-[380px] lg:mt-6 lg:max-w-[460px]">
          <AdminCharacter className="relative z-[1] block h-auto w-full" />
          <FloatCard icon={Inbox} label="Leads" className="hg-admin-bob left-0 top-[18%] z-[2]" />
          <FloatCard icon={MessageSquare} label="Messages" className="hg-admin-bob-2 right-0 top-[8%] z-[2]" />
          <FloatCard icon={CalendarCheck} label="Attendance" className="hg-admin-bob-3 -left-4 top-[52%] z-[2]" />
          <FloatCard icon={Trophy} label="Results" className="hg-admin-bob right-[-8px] top-[44%] z-[2]" />
        </div>
      </section>

      {/* ---------- Right: login form ---------- */}
      <section className="flex items-center justify-center bg-white px-5 py-10 sm:px-10">
        <div className="w-full max-w-[400px]">
          <div className="hidden lg:block">
            <BrandLogo />
          </div>
          <div className="mt-0 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECF8EE] text-[#1E7330] lg:mt-10">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-[28px] font-extrabold leading-tight text-[#01202B]">Welcome back, Admin</h1>
          <p className="mt-1.5 text-sm text-slate-600">Sign in to manage The Hind Guru Academy. Staff only.</p>

          {!available && (
            <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3 text-[13px] text-amber-900">
              Admin login is not set up yet. Add <b>ADMIN_PASSWORD</b> and <b>SESSION_SECRET</b> in Vercel → Settings → Environment Variables, then
              redeploy.
            </p>
          )}

          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-[13px] font-bold text-slate-700">Admin password</span>
              <span className="relative mt-1.5 block">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={show ? "text" : "password"}
                  required
                  autoFocus
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-10 pr-12 text-[15px] text-[#01202B] outline-none transition focus:border-[#2E9E44] focus:bg-white focus:ring-4 focus:ring-[#2E9E44]/15"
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
              {busy ? "Checking…" : "Log in to dashboard"}
            </button>
          </form>

          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5 text-[13px]">
            <Link href="/" className="inline-flex items-center gap-1.5 font-semibold text-[#1E7330] hover:underline">
              <ArrowLeft className="h-4 w-4" /> Back to website
            </Link>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5" /> Protected area
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
