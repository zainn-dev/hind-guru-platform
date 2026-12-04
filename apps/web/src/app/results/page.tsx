import React from "react";
import { Award } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";

export default function ResultsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="glass-indigo rounded-3xl p-8 sm:p-10 text-white space-y-3">
        <span className="rounded-full bg-[#FFD447] text-[#363C7A] px-3 py-1 text-xs font-extrabold">
          ACHIEVEMENTS & TESTIMONIALS
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Results & Student Voices</h1>
        <p className="text-sm text-white/80 max-w-3xl">
          Official academy metrics and student feedback from thehindguru.com. Individual ranker scorecards are marked as demo placeholders until verified student rank records are uploaded by Admin.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {HIND_GURU_SITE_DATA.stats.map((s) => (
          <div key={s.label} className="glass-card rounded-3xl p-6 text-center space-y-1">
            <Award className="h-7 w-7 text-[#363C7A] mx-auto mb-2" />
            <div className="text-3xl font-extrabold text-[#363C7A]">{s.value}</div>
            <div className="text-sm font-bold text-[#101828]">{s.label}</div>
            <div className="text-[11px] text-slate-500">{s.note}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {HIND_GURU_SITE_DATA.testimonials.map((t) => (
          <div key={t.id} className="glass-card rounded-3xl p-6 space-y-3">
            <p className="text-sm text-slate-700 leading-relaxed">“{t.quote}”</p>
            <div className="text-xs font-extrabold text-[#363C7A]">— {t.studentName}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
