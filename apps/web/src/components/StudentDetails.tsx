"use client";

import React, { useState } from "react";
import { Loader2, Phone, User, X } from "lucide-react";
import type { QuickLeadInput } from "../lib/schemas";

/**
 * Short "name + mobile" step shared by the study-material PDF gate, course enrolment and Guru Connect.
 * Details are remembered on this device so a student types them once.
 */
export type Student = { name: string; mobile: string };

const KEY = "hg-student";
const MOBILE_RE = /^(\+?91)?[6-9]\d{9}$/;

export function getSavedStudent(): Student | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return s && typeof s.name === "string" && typeof s.mobile === "string" ? s : null;
  } catch {
    return null;
  }
}

export function saveStudent(s: Student) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* private mode: just ask again next time */
  }
}

export function checkStudent(name: string, mobile: string): string | null {
  if (name.trim().length < 2) return "Enter your full name";
  if (!MOBILE_RE.test(mobile.replace(/[\s-]/g, ""))) return "Enter a valid 10-digit mobile number";
  return null;
}

/** Sends a lead to Admin → Leads. keepalive lets it finish even if the page navigates away. */
export async function sendQuickLead(input: QuickLeadInput): Promise<boolean> {
  try {
    const res = await fetch("/api/leads/quick", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(input),
      keepalive: true,
    });
    return res.ok;
  } catch {
    return false;
  }
}

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 py-3 text-sm text-[#01202B] outline-none focus:border-[#2E9E44] focus:ring-2 focus:ring-[#2E9E44]/20";

/** Name + mobile fields. onSubmit runs synchronously in the submit event (so it may open a tab). */
export function StudentDetailsForm({
  submitLabel,
  busy,
  onSubmit,
}: {
  submitLabel: string;
  busy?: boolean;
  onSubmit: (s: Student) => void;
}) {
  const saved = typeof window === "undefined" ? null : getSavedStudent();
  const [name, setName] = useState(saved?.name ?? "");
  const [mobile, setMobile] = useState(saved?.mobile ?? "");
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const err = checkStudent(name, mobile);
        setError(err);
        if (err) return;
        const s = { name: name.trim(), mobile: mobile.replace(/[\s-]/g, "") };
        saveStudent(s);
        onSubmit(s);
      }}
      className="space-y-3"
    >
      <label className="block">
        <span className="text-xs font-bold text-slate-600">Full name</span>
        <span className="relative mt-1 block">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            maxLength={80}
            placeholder="Your name"
            className={inputCls}
          />
        </span>
      </label>
      <label className="block">
        <span className="text-xs font-bold text-slate-600">Mobile number</span>
        <span className="relative mt-1 block">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={16}
            placeholder="10-digit mobile"
            className={inputCls}
          />
        </span>
      </label>
      {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#2E9E44] py-3 text-sm font-extrabold text-white hover:bg-[#1E7330] transition disabled:opacity-60"
      >
        {busy && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitLabel}
      </button>
    </form>
  );
}

/** Centered dialog shell used by the gates. */
export function StudentDialog({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-[#01202B]/60 p-3 sm:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-sm rounded-3xl bg-white p-5 sm:p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2 className="text-lg font-extrabold text-[#01202B]">{title}</h2>
            {subtitle && <p className="text-xs text-[#667085] mt-1">{subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
