import React from "react";
import Link from "next/link";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { CheckCircle2 } from "lucide-react";

export default function PhilosophyPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="glass-indigo rounded-3xl p-8 text-white space-y-3">
        <span className="rounded-full bg-[#FFD447] text-[#363C7A] px-3 py-1 text-xs font-extrabold">
          OUR PHILOSOPHY • THEHINDGURU.COM
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Our Educational Philosophy</h1>
        <p className="text-sm sm:text-base text-white/85 leading-relaxed">
          {HIND_GURU_SITE_DATA.about.philosophy}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="glass-card rounded-3xl p-6 space-y-2">
          <h2 className="text-lg font-extrabold text-[#363C7A]">Faculty Mentorship</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Our teaching staff is reliable, disciplined, skilled, and supportive — organized cohesively so every student feels motivated and confident.
          </p>
        </div>
        <div className="glass-card rounded-3xl p-6 space-y-2">
          <h2 className="text-lg font-extrabold text-[#363C7A]">Hard Work & Discipline</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We believe hard work is intrinsically virtuous and deserves recognition — expecting the best from every single student in non-crowded classrooms.
          </p>
        </div>
        <div className="glass-card rounded-3xl p-6 space-y-2">
          <h2 className="text-lg font-extrabold text-[#363C7A]">Faculty + Admin + Parents</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We monitor classroom progress and maintain continuous discussions with parents so faculty, administration, and families secure top results together.
          </p>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-7 space-y-3">
        <h2 className="text-xl font-extrabold text-[#162230]">Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {HIND_GURU_SITE_DATA.about.coreValues.map((v) => (
            <div key={v} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="h-4 w-4 text-[#159B72] shrink-0 mt-0.5" />
              <span>{v}</span>
            </div>
          ))}
        </div>
        <div className="pt-3">
          <Link href="/about" className="text-xs font-extrabold text-[#363C7A] hover:underline">
            ← Read About Us & Leadership
          </Link>
        </div>
      </div>
    </div>
  );
}
