import React from "react";
import { Award, GraduationCap, Trophy } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";

export default function ResultsPage() {
  const { neet2026, neet2025, neet2024, jee2025, class10_2026 } =
    HIND_GURU_SITE_DATA.prospectus2026.results2026;

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#1E7330] to-[#2E9E44] p-7 sm:p-10 text-white space-y-3 shadow-md">
          <span className="inline-block rounded-full bg-[#FFD447] text-[#14532D] px-3 py-1 text-xs font-extrabold">
            OFFICIAL PROSPECTUS 2026 • VERIFIED SELECTIONS
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Results &amp; Achievers</h1>
          <p className="text-sm text-white/90 max-w-3xl">
            Verified NEET, IIT-JEE, Jamia Millia Islamia &amp; Class 10th/12th Board achievements from The Hind Guru Academy &amp; The Hind Guru International School.
          </p>
        </div>

        {/* Headline Metric Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {HIND_GURU_SITE_DATA.stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-slate-200 bg-[#F8FAF8] p-5 text-center space-y-1"
            >
              <Award className="h-6 w-6 text-[#2E9E44] mx-auto mb-1" />
              <div className="text-2xl sm:text-3xl font-extrabold text-[#1E7330]">{s.value}</div>
              <div className="text-xs sm:text-sm font-bold text-[#0F172A]">{s.label}</div>
              <div className="text-[11px] text-slate-500">{s.note}</div>
            </div>
          ))}
        </div>

        {/* NEET Results 2026 */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#2E9E44]" />
            <h2 className="text-2xl font-extrabold text-[#0F172A]">NEET Results 2026 Toppers</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {neet2026.map((r) => (
              <div
                key={r.name}
                className="rounded-2xl border border-[#BBF7D0] bg-[#ECF8EE] p-4 text-center space-y-1"
              >
                <div className="text-2xl font-extrabold text-[#14532D]">{r.score}</div>
                <div className="text-sm font-extrabold text-[#0F172A]">{r.name}</div>
                <div className="text-[10px] font-bold text-[#1E7330]">{r.exam}</div>
              </div>
            ))}
          </div>
        </section>

        {/* JEE Adv 2025 + NEET 2024 & 2025 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#0F172A]">NEET 2024 &amp; 2025 Selections</h2>
              <span className="rounded-full bg-[#ECF8EE] px-3 py-1 text-[11px] font-bold text-[#1E7330]">
                Medical Top Ranks
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[...neet2024.slice(0, 4), ...neet2025.slice(0, 4)].map((r) => (
                <div key={`${r.exam}-${r.name}`} className="rounded-xl border border-slate-200 bg-[#F8FAF8] p-3">
                  <div className="text-sm font-extrabold text-[#1E7330]">{r.score}</div>
                  <div className="text-xs font-bold text-[#0F172A] mt-0.5">{r.name}</div>
                  <div className="text-[10px] text-slate-500">{r.exam}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-[#0F172A]">JEE Adv. 2025 &amp; B.Tech Selections</h2>
              <span className="rounded-full bg-[#ECF8EE] px-3 py-1 text-[11px] font-bold text-[#1E7330]">
                IIT / Jamia / NSIT
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {jee2025.map((r) => (
                <div key={r.name} className="rounded-xl border border-slate-200 bg-[#F8FAF8] p-3">
                  <div className="text-xs font-extrabold text-[#1E7330]">{r.score}</div>
                  <div className="text-xs font-bold text-[#0F172A] mt-0.5">{r.name}</div>
                  <div className="text-[10px] text-slate-500">{r.exam}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Class 10th Results 2026 */}
        <section className="rounded-2xl border border-slate-200 bg-[#F8FAF8] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[#2E9E44]" />
            <h2 className="text-xl font-extrabold text-[#0F172A]">
              Class 10th Results 2026 (Jamia &amp; CBSE Boards)
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {class10_2026.map((c) => (
              <div key={c.name} className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-1">
                <div className="text-xs font-extrabold text-[#1E7330]">{c.score}</div>
                <div className="text-sm font-bold text-[#0F172A]">{c.name}</div>
                <div className="text-[10px] font-semibold text-slate-500">{c.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Student Voices */}
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#0F172A]">Student Voices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {HIND_GURU_SITE_DATA.testimonials.map((t) => (
              <div key={t.id} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
                <p className="text-sm text-slate-700 leading-relaxed">“{t.quote}”</p>
                <div className="text-xs font-extrabold text-[#1E7330]">— {t.studentName}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
