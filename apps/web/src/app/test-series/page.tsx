import React from "react";
import Link from "next/link";
import { Clock, FileCheck2 } from "lucide-react";
import { FALLBACK_TESTS } from "../../lib/webClient";

export default function TestSeriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="glass-card rounded-3xl p-8">
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#363C7A]">
          IIT-JEE • NEET • CUET • CLAT
        </span>
        <h1 className="text-3xl font-extrabold text-[#101828] mt-1">Hind Guru Online Test Series</h1>
        <p className="text-sm text-slate-600 mt-2 max-w-3xl">
          Attempt timed NTA-pattern tests with question palettes, mark-for-review, negative marking, and authoritative backend scoring (labelled Demo Questions until official question banks are uploaded).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FALLBACK_TESTS.map((t) => (
          <div key={t.id} className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-[#363C7A] px-3 py-1 font-bold text-[#FFD447]">
                  {t.category.replace("_", " ")}
                </span>
                <span className="rounded-full bg-[#363C7A]/10 px-2.5 py-0.5 font-bold text-[#363C7A]">Demo Test</span>
              </div>
              <h2 className="text-lg font-extrabold text-[#101828]">{t.title}</h2>
              <p className="text-sm text-slate-600">{t.description}</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center text-xs bg-[#363C7A]/5 rounded-2xl p-3">
                <div>
                  <div className="font-extrabold text-[#363C7A]">{t.durationMinutes}m</div>
                  <div className="text-slate-500">Duration</div>
                </div>
                <div>
                  <div className="font-extrabold text-[#363C7A]">{t.totalQuestions}</div>
                  <div className="text-slate-500">Questions</div>
                </div>
                <div>
                  <div className="font-extrabold text-[#363C7A]">{t.totalMarks}</div>
                  <div className="text-slate-500">Max Marks</div>
                </div>
              </div>
              <Link
                href={`/test-series/${t.slug}`}
                className="flex items-center justify-center gap-2 w-full rounded-2xl bg-[#363C7A] py-3 text-xs font-extrabold text-white hover:bg-[#242856]"
              >
                <FileCheck2 className="h-4 w-4 text-[#FFD447]" /> Start Timed Exam
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-3xl p-6 flex items-center gap-3 text-xs text-slate-600">
        <Clock className="h-5 w-5 text-[#363C7A] shrink-0" />
        <span>
          Note: When signed in with <code className="font-bold text-[#363C7A]">apps/api</code> running, attempts are started, timed, and graded authoritatively on the server.
        </span>
      </div>
    </div>
  );
}
