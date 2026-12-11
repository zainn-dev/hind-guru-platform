import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, FileCheck2, FileText } from "lucide-react";
import { FALLBACK_TESTS } from "../../lib/webClient";
import { PageHero } from "../../components/PageHero";

export const metadata: Metadata = {
  title: "Online Test Series",
  description: "Timed NTA-pattern online mock tests for IIT-JEE, NEET, CUET and CLAT with instant score analysis.",
};

export default function TestSeriesPage() {
  return (
    <>
    <PageHero
      crumb="Test Series"
      eyebrow="IIT-JEE • NEET • CUET • CLAT"
      title="Hind Guru Online Test Series"
      description="Attempt timed NTA-pattern tests with question palettes, mark-for-review, negative marking and instant score analysis."
    />
    <div className="container-page py-10 sm:py-14 space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FALLBACK_TESTS.map((t) => (
          <div key={t.id} className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full bg-[#2E9E44] px-3 py-1 font-bold text-[#FFD447]">
                  {t.category.replace("_", " ")}
                </span>
                <span className="rounded-full bg-[#2E9E44]/10 px-2.5 py-0.5 font-bold text-[#1E7330]">NTA Pattern</span>
              </div>
              <h2 className="text-lg font-extrabold text-[#01202B]">{t.title}</h2>
              <p className="text-sm text-slate-600">{t.description}</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center text-xs bg-[#2E9E44]/5 rounded-2xl p-3">
                <div>
                  <div className="font-extrabold text-[#1E7330]">{t.durationMinutes}m</div>
                  <div className="text-slate-500">Duration</div>
                </div>
                <div>
                  <div className="font-extrabold text-[#1E7330]">{t.totalQuestions}</div>
                  <div className="text-slate-500">Questions</div>
                </div>
                <div>
                  <div className="font-extrabold text-[#1E7330]">{t.totalMarks}</div>
                  <div className="text-slate-500">Max Marks</div>
                </div>
              </div>
              <Link
                href={`/test-series/${t.slug}`}
                className="flex items-center justify-center gap-2 w-full rounded-2xl bg-[#2E9E44] py-3 text-xs font-extrabold text-white hover:bg-[#1E7330]"
              >
                <FileCheck2 className="h-4 w-4 text-[#FFD447]" /> Start Timed Exam
              </Link>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/study-materials#papers"
        className="glass-card glass-card-hover rounded-3xl p-5 sm:p-6 flex items-center gap-4 group"
      >
        <div className="h-12 w-12 rounded-2xl bg-[#2E9E44] text-[#FFD447] flex items-center justify-center shrink-0">
          <FileText className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-extrabold text-base sm:text-lg text-[#01202B]">Old test papers &amp; answer keys</h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Download past Hind Guru NEET &amp; JEE batch tests (R-27, S-10, A-10, A-8, Scorer) with their answer keys.
          </p>
        </div>
        <ArrowRight className="h-5 w-5 text-[#1E7330] shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>

      <div className="glass-card rounded-3xl p-6 flex items-center gap-3 text-xs text-slate-600">
        <Clock className="h-5 w-5 text-[#1E7330] shrink-0" />
        <span>
          Tip: Sign in before starting a test so your attempts, scores and analysis are saved to your student dashboard.
        </span>
      </div>
    </div>
    </>
  );
}
