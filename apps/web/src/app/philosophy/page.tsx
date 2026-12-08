import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "../../components/PageHero";

export const metadata: Metadata = {
  title: "Our Philosophy",
  description: "The educational philosophy and core values of The Hind Guru Academy.",
};

export default function PhilosophyPage() {
  return (
    <>
    <PageHero
      crumb="Philosophy"
      eyebrow="Our Philosophy"
      title="Our Educational Philosophy"
      description={HIND_GURU_SITE_DATA.about.philosophy}
    />
    <div className="container-page py-12 sm:py-16 space-y-6">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="glass-card rounded-3xl p-6 space-y-2">
          <h2 className="text-lg font-extrabold text-[#1E7330]">Faculty Mentorship</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Our teaching staff is reliable, disciplined, skilled, and supportive — organized cohesively so every student feels motivated and confident.
          </p>
        </div>
        <div className="glass-card rounded-3xl p-6 space-y-2">
          <h2 className="text-lg font-extrabold text-[#1E7330]">Hard Work & Discipline</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We believe hard work is intrinsically virtuous and deserves recognition — expecting the best from every single student in non-crowded classrooms.
          </p>
        </div>
        <div className="glass-card rounded-3xl p-6 space-y-2">
          <h2 className="text-lg font-extrabold text-[#1E7330]">Faculty + Admin + Parents</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We monitor classroom progress and maintain continuous discussions with parents so faculty, administration, and families secure top results together.
          </p>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-7 space-y-3">
        <h2 className="text-xl font-extrabold text-[#01202B]">Core Values</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {HIND_GURU_SITE_DATA.about.coreValues.map((v) => (
            <div key={v} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="h-4 w-4 text-[#2E9E44] shrink-0 mt-0.5" />
              <span>{v}</span>
            </div>
          ))}
        </div>
        <div className="pt-3">
          <Link href="/about" className="text-xs font-extrabold text-[#1E7330] hover:underline">
            ← Read About Us & Leadership
          </Link>
        </div>
      </div>
    </div>
    </>
  );
}
