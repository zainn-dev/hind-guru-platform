"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Printer } from "lucide-react";
import { BrandLogo } from "../../../components/BrandLogo";
import { istInstant } from "../../../lib/schemas";

type Card = {
  regNo: string;
  name: string;
  parentName: string;
  classLevel: string;
  stream: string;
  campus: string;
  examDate: string | null;
  venue: string | null;
  reportingTime: string | null;
  note: string | null;
  status: string;
  score: string | null;
  scholarship: string | null;
};

const input =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] focus:border-[#2E9E44] focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/20";

function AdmitCard() {
  const params = useSearchParams();
  const [regNo, setRegNo] = useState(params.get("reg") ?? "");
  const [mobile, setMobile] = useState("");
  const [card, setCard] = useState<Card | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const examText = card?.examDate
    ? istInstant(card.examDate).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" })
    : null;

  return (
    <div className="container-page max-w-3xl py-10 sm:py-14">
      <div className="print:hidden">
        <p className="text-sm font-semibold text-[#1E7330]">Hind Guru Scholarship Test</p>
        <h1 className="mt-1 text-[28px] font-semibold text-[#01202B] sm:text-[34px]">Admit card &amp; result</h1>
        <p className="mt-2 text-[15px] text-slate-600">
          Enter the registration number you got after registering, and the same mobile number.{" "}
          <Link href="/scholarship#register" className="font-medium text-[#1E7330] underline">Not registered yet?</Link>
        </p>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setError(null);
            setCard(null);
            const res = await fetch("/api/hgst/admit-card", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ regNo, mobile }),
            }).catch(() => null);
            const json = (await res?.json().catch(() => null)) as { success?: boolean; message?: string; data?: Card } | null;
            if (res?.ok && json?.data) setCard(json.data);
            else setError(json?.message ?? "Could not reach the server. Please try again.");
            setBusy(false);
          }}
          className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
        >
          <label className="space-y-1.5">
            <span className="text-[13px] font-medium">Registration number</span>
            <input required className={`${input} uppercase`} placeholder="HGST2027-0001" value={regNo} onChange={(e) => setRegNo(e.target.value)} />
          </label>
          <label className="space-y-1.5">
            <span className="text-[13px] font-medium">Mobile number</span>
            <input required type="tel" inputMode="tel" className={input} value={mobile} onChange={(e) => setMobile(e.target.value)} />
          </label>
          <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">
            {busy ? "Checking…" : "Show"}
          </button>
          {error && (
            <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13.5px] text-rose-700 sm:col-span-3">
              {error}
            </p>
          )}
        </form>
      </div>

      {card && (
        <div className="mt-8">
          {card.status === "result_declared" && (card.score || card.scholarship) && (
            <div className="mb-6 rounded-2xl border border-[#BFE5C8] bg-[#ECF8EE] p-5 print:hidden">
              <p className="text-sm font-semibold text-[#1E7330]">Your HGST result</p>
              <div className="mt-2 flex flex-wrap gap-8">
                {card.score && (
                  <div>
                    <div className="text-[13px] text-slate-600">Score</div>
                    <div className="text-[26px] font-semibold text-[#01202B]">{card.score}</div>
                  </div>
                )}
                {card.scholarship && (
                  <div>
                    <div className="text-[13px] text-slate-600">Scholarship</div>
                    <div className="text-[26px] font-semibold text-[#1E7330]">{card.scholarship}</div>
                  </div>
                )}
              </div>
              <p className="mt-2 text-[13.5px] text-slate-700">Visit the academy with your documents to claim your scholarship.</p>
            </div>
          )}

          <article className="overflow-hidden rounded-2xl border-2 border-[#1E7330] bg-white">
            <header className="flex items-center justify-between gap-4 border-b border-slate-200 bg-[#ECF8EE] px-5 py-4">
              <BrandLogo />
              <div className="text-right">
                <div className="text-[12px] text-slate-600">ADMIT CARD</div>
                <div className="font-semibold text-[#1E7330]">HGST</div>
              </div>
            </header>
            <dl className="grid grid-cols-1 gap-x-8 gap-y-3 p-5 text-[14.5px] sm:grid-cols-2">
              {[
                ["Registration no.", card.regNo],
                ["Student name", card.name],
                ["Parent / guardian", card.parentName],
                ["Class", card.classLevel],
                ["Course", card.stream],
                ["Campus", card.campus],
                ["Exam date & time", examText ?? "To be announced — check again later"],
                ["Reporting time", card.reportingTime ?? "—"],
                ["Exam centre", card.venue ?? "To be announced"],
              ].map(([k, v]) => (
                <div key={k} className={k === "Exam centre" ? "sm:col-span-2" : ""}>
                  <dt className="text-[12px] uppercase tracking-wide text-slate-500">{k}</dt>
                  <dd className="font-medium text-[#01202B]">{v}</dd>
                </div>
              ))}
            </dl>
            <footer className="border-t border-dashed border-slate-300 px-5 py-4 text-[13px] text-slate-600">
              {card.note ?? "Bring this admit card (printed or on phone) and a school ID card. Reach the centre before the reporting time."}
              <div className="mt-6 flex justify-end">
                <div className="w-48 border-t border-slate-400 pt-1 text-center text-[12px]">Student&apos;s signature</div>
              </div>
            </footer>
          </article>

          {examText && (
            <button type="button" onClick={() => window.print()} className="btn-primary mt-5 print:hidden">
              <Printer className="h-4 w-4" /> Print / save as PDF
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function AdmitCardPage() {
  return (
    <Suspense>
      <AdmitCard />
    </Suspense>
  );
}
