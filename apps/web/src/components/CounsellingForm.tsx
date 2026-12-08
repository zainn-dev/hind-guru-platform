"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Phone } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { submitLead } from "../lib/leads";

const CLASSES = ["Class 8", "Class 9", "Class 10", "Class 11", "Class 12", "12th Pass", "Graduate"];
const GOALS = ["NEET-UG", "IIT-JEE", "Foundation / Boards", "CUET & CLAT", "UPSC", "HGST Scholarship"];

const EMPTY = { name: "", mobile: "", email: "", klass: "Class 12", goal: "NEET-UG" };

const PRIMARY_PHONE = HIND_GURU_SITE_DATA.contact.phones[0]!;
const WHATSAPP_NUMBER = PRIMARY_PHONE.replace(/\D/g, "");

/**
 * Short "book a free counselling call" form, posted to /api/leads.
 * If the lead could not be saved we say so and hand the student a WhatsApp / call fallback.
 */
export function CounsellingForm({
  defaultGoal,
  compact = false,
  submitLabel = "Book free counselling",
}: {
  defaultGoal?: string;
  compact?: boolean;
  submitLabel?: string;
}) {
  const [form, setForm] = useState({ ...EMPTY, goal: defaultGoal ?? EMPTY.goal });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [error, setError] = useState<string | null>(null);

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const mobile = form.mobile.replace(/\D/g, "").slice(-10);
    if (form.name.trim().length < 2) return setError("Please enter the student's name.");
    if (!/^[6-9]\d{9}$/.test(mobile)) return setError("Please enter a valid 10-digit mobile number.");
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) return setError("Please enter a valid email address.");
    setError(null);
    setState("sending");

    const [firstName, ...rest] = form.name.trim().split(/\s+/);
    try {
      await submitLead({
        firstName: firstName!,
        lastName: rest.join(" ") || "-",
        email: form.email.trim(),
        mobile,
        courseInterest: form.goal,
        message: `Free counselling request — ${form.klass}, preparing for ${form.goal}.`,
      });
      setState("sent");
    } catch (err) {
      if ((err as { status?: number }).status === 400) {
        setError((err as Error).message);
        setState("idle");
      } else {
        setState("failed");
      }
    }
  }

  if (state === "sent") {
    return (
      <div className="flex flex-col items-start gap-3 py-4">
        <CheckCircle2 className="h-9 w-9 text-[#2E9E44]" />
        <h3 className="text-lg font-bold text-[#01202B]">Request received</h3>
        <p className="text-sm text-slate-600">
          Thanks, {form.name.split(" ")[0]}. A counsellor from our Okhla office will call you on{" "}
          <strong className="text-slate-800">{form.mobile}</strong> during office hours.
        </p>
        <button type="button" onClick={() => { setForm({ ...EMPTY, goal: defaultGoal ?? EMPTY.goal }); setState("idle"); }} className="text-sm font-semibold text-[#1E7330] hover:underline">
          Book for another student
        </button>
      </div>
    );
  }

  if (state === "failed") {
    const text = encodeURIComponent(
      `Hi, I'd like a free counselling session.\nName: ${form.name}\nClass: ${form.klass}\nGoal: ${form.goal}\nMobile: ${form.mobile}`,
    );
    return (
      <div className="flex flex-col items-start gap-3 py-4">
        <h3 className="text-lg font-bold text-[#01202B]">We couldn&apos;t send that just now</h3>
        <p className="text-sm text-slate-600">Your details are ready — send them on WhatsApp or call the admissions desk directly.</p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`} target="_blank" rel="noreferrer" className="btn-primary">
            Send on WhatsApp <ArrowRight className="h-4 w-4" />
          </a>
          <a href={`tel:${PRIMARY_PHONE}`} className="btn-secondary">
            <Phone className="h-4 w-4" /> {PRIMARY_PHONE}
          </a>
        </div>
        <button type="button" onClick={() => setState("idle")} className="text-sm font-semibold text-slate-500 hover:text-slate-800">
          Try again
        </button>
      </div>
    );
  }

  const field =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#2E9E44] focus:ring-2 focus:ring-[#2E9E44]/15";
  const label = "mb-1.5 block text-[13px] font-medium text-slate-700";

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className={`grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label htmlFor="cf-name" className={label}>Student name</label>
          <input id="cf-name" autoComplete="name" value={form.name} onChange={set("name")} className={field} placeholder="Full name" />
        </div>
        <div>
          <label htmlFor="cf-mobile" className={label}>Mobile number</label>
          <div className="flex">
            <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-300 bg-slate-50 px-3 text-sm text-slate-500">+91</span>
            <input
              id="cf-mobile"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              value={form.mobile}
              onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value.replace(/\D/g, "") }))}
              className={`${field} rounded-l-none`}
              placeholder="10-digit number"
            />
          </div>
        </div>
      </div>
      <div>
        <label htmlFor="cf-email" className={label}>
          Email
        </label>
        <input id="cf-email" type="email" autoComplete="email" value={form.email} onChange={set("email")} className={field} placeholder="you@example.com" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-class" className={label}>Class</label>
          <select id="cf-class" value={form.klass} onChange={set("klass")} className={field}>
            {CLASSES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="cf-goal" className={label}>Goal</label>
          <select id="cf-goal" value={form.goal} onChange={set("goal")} className={field}>
            {GOALS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
      </div>

      {error && <p role="alert" className="text-[13px] font-medium text-rose-600">{error}</p>}

      <button type="submit" disabled={state === "sending"} className="btn-primary w-full justify-center disabled:opacity-70">
        {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {state === "sending" ? "Sending…" : submitLabel}
      </button>
      <p className="text-center text-[12px] text-slate-500">No spam. We only call about admissions.</p>
    </form>
  );
}
