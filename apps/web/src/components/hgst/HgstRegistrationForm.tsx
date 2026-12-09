"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { HGST_CAMPUSES, HGST_CLASSES, HGST_STREAMS } from "../../lib/schemas";
import { useContact } from "../SiteContentProvider";
import { trackRegistration } from "../../lib/track";

const EMPTY = { name: "", parentName: "", mobile: "", email: "", classLevel: "", stream: "", campus: "", school: "" };

export function HgstRegistrationForm({ open }: { open: boolean }) {
  const contact = useContact();
  const ADMISSIONS_PHONE = contact.phone;
  const whatsappLink = contact.wa;
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState<"idle" | "busy" | "failed">("idle");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ regNo: string; already?: boolean } | null>(null);

  const set = (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value });
  const input =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-[#01202B] focus:border-[#2E9E44] focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/20";

  if (!open) {
    return (
      <div className="space-y-3 text-[15px] text-slate-700">
        <p>Online registration for the next HGST opens soon.</p>
        <p>
          Call <a className="font-medium text-[#1E7330] underline" href={contact.tel}>{ADMISSIONS_PHONE}</a> to reserve a seat
          or to ask about the dates.
        </p>
      </div>
    );
  }

  if (done) {
    return (
      <div className="space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-[#BFE5C8] bg-[#ECF8EE] p-4">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2E9E44]" />
          <div>
            <p className="font-semibold text-[#01202B]">{done.already ? "You are already registered." : "Registration successful!"}</p>
            <p className="mt-1 text-[14px] text-slate-700">
              Your registration number is <b className="text-[18px] text-[#1E7330]">{done.regNo}</b>. Note it down — you need it with your mobile
              number to download the admit card.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/scholarship/admit-card?reg=${encodeURIComponent(done.regNo)}`} className="btn-primary">
            View admit card
          </Link>
          <a
            className="btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
            href={whatsappLink(`Hi, I registered for HGST. My registration number is ${done.regNo}.`)}
          >
            Confirm on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate={false}
      onSubmit={async (e) => {
        e.preventDefault();
        setState("busy");
        setError(null);
        try {
          const res = await fetch("/api/hgst", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(form) });
          const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string; data?: { regNo: string; already?: boolean } } | null;
          if (res.ok && json?.success && json.data) {
            if (!json.data.already) trackRegistration({ stream: form.stream, class_level: form.classLevel });
            setDone(json.data);
            return;
          }
          if (res.status === 400 || res.status === 409) {
            setError(json?.message ?? "Please check the form.");
            setState("idle");
            return;
          }
          setState("failed");
        } catch {
          setState("failed");
        }
      }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      <label className="space-y-1.5">
        <span className="text-[13px] font-medium">Student name *</span>
        <input required autoComplete="name" className={input} value={form.name} onChange={set("name")} />
      </label>
      <label className="space-y-1.5">
        <span className="text-[13px] font-medium">Parent / guardian name *</span>
        <input required className={input} value={form.parentName} onChange={set("parentName")} />
      </label>
      <label className="space-y-1.5">
        <span className="text-[13px] font-medium">Mobile number *</span>
        <input required type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" className={input} value={form.mobile} onChange={set("mobile")} />
      </label>
      <label className="space-y-1.5">
        <span className="text-[13px] font-medium">Email (optional)</span>
        <input type="email" autoComplete="email" className={input} value={form.email} onChange={set("email")} />
      </label>
      <label className="space-y-1.5">
        <span className="text-[13px] font-medium">Current class *</span>
        <select required className={input} value={form.classLevel} onChange={set("classLevel")}>
          <option value="">Choose…</option>
          {HGST_CLASSES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className="space-y-1.5">
        <span className="text-[13px] font-medium">Course *</span>
        <select required className={input} value={form.stream} onChange={set("stream")}>
          <option value="">Choose…</option>
          {HGST_STREAMS.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className="space-y-1.5">
        <span className="text-[13px] font-medium">Preferred campus *</span>
        <select required className={input} value={form.campus} onChange={set("campus")}>
          <option value="">Choose…</option>
          {HGST_CAMPUSES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className="space-y-1.5">
        <span className="text-[13px] font-medium">School name (optional)</span>
        <input className={input} value={form.school} onChange={set("school")} />
      </label>

      {error && (
        <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13.5px] text-rose-700 sm:col-span-2">
          {error}
        </p>
      )}
      {state === "failed" && (
        <div role="alert" className="space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-[13.5px] text-amber-900 sm:col-span-2">
          <p className="font-medium">We couldn&apos;t complete your registration just now. Please register on WhatsApp or call us.</p>
          <div className="flex flex-wrap gap-2">
            <a
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !py-2"
              href={whatsappLink(
                `HGST registration\nStudent: ${form.name}\nParent: ${form.parentName}\nMobile: ${form.mobile}\nClass: ${form.classLevel}\nCourse: ${form.stream}\nCampus: ${form.campus}`,
              )}
            >
              Register on WhatsApp
            </a>
            <a className="btn-secondary !py-2" href={contact.tel}>
              {ADMISSIONS_PHONE}
            </a>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={state === "busy"} className="btn-primary disabled:opacity-60">
          {state === "busy" ? "Registering…" : "Register for HGST"}
        </button>
        <span className="text-[12.5px] text-slate-500">Free · takes under a minute</span>
      </div>
    </form>
  );
}
