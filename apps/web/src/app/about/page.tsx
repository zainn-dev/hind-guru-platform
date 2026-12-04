import React from "react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="glass-indigo rounded-3xl p-8 sm:p-10 text-white space-y-4">
        <span className="rounded-full bg-[#FFD447] text-[#363C7A] px-3 py-1 text-xs font-extrabold">
          ABOUT & PHILOSOPHY • THEHINDGURU.COM
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">About {HIND_GURU_SITE_DATA.brand.name}</h1>
        <p className="text-sm sm:text-base text-white/85 leading-relaxed">{HIND_GURU_SITE_DATA.about.summary}</p>
        <p className="text-xs text-[#FFD447] font-bold">
          Director / Founder: {HIND_GURU_SITE_DATA.brand.director}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card rounded-3xl p-7 space-y-3">
          <h2 className="text-xl font-extrabold text-[#363C7A]">Our Vision</h2>
          <p className="text-sm text-slate-700 leading-relaxed">{HIND_GURU_SITE_DATA.about.vision}</p>
        </div>
        <div className="glass-card rounded-3xl p-7 space-y-3">
          <h2 className="text-xl font-extrabold text-[#363C7A]">Our Mission</h2>
          <p className="text-sm text-slate-700 leading-relaxed">{HIND_GURU_SITE_DATA.about.mission}</p>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-7 space-y-4">
        <h2 className="text-xl font-extrabold text-[#101828]">Core Values & Educational Philosophy</h2>
        <p className="text-sm text-slate-700 leading-relaxed">{HIND_GURU_SITE_DATA.about.philosophy}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {HIND_GURU_SITE_DATA.about.coreValues.map((v) => (
            <div key={v} className="flex items-start gap-2 text-sm text-slate-700">
              <CheckCircle2 className="h-4 w-4 text-[#159B72] shrink-0 mt-0.5" />
              <span>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
