import React from "react";
import type { Metadata } from "next";
import { Award } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { PageHero } from "../../components/PageHero";
import { ResultsWall } from "../../components/results/ResultsWall";
import { topperPhoto } from "../../lib/topperPhotos";
import { listResultEntries } from "../../lib/server/data";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Results & Achievers",
  description: "Verified NEET, IIT-JEE, Jamia and Class 10th results of The Hind Guru Academy students.",
  alternates: { canonical: "/results" },
};

export default async function ResultsPage() {
  const extra = (await listResultEntries()).map(({ id, name, exam, year, score, detail }) => ({ id, name, exam, year, score, detail }));

  return (
    <div className="bg-white">
      <PageHero
        crumb="Results"
        eyebrow="Verified selections"
        title="Results & Achievers"
        description="Verified NEET, IIT-JEE, Jamia Millia Islamia & Class 10th/12th Board achievements from The Hind Guru Academy & The Hind Guru International School."
      />
      <div className="container-page space-y-12 py-12 sm:py-16">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {HIND_GURU_SITE_DATA.stats.map((s) => (
            <div key={s.label} className="space-y-1 rounded-2xl border border-slate-200 bg-[#F8FAF8] p-5 text-center">
              <Award className="mx-auto mb-1 h-6 w-6 text-[#2E9E44]" />
              <div className="text-2xl font-extrabold text-[#1E7330] sm:text-3xl">{s.value}</div>
              <div className="text-xs font-bold text-[#01202B] sm:text-sm">{s.label}</div>
              <div className="text-[11px] text-slate-500">{s.note}</div>
            </div>
          ))}
        </div>

        <section aria-labelledby="wall" className="space-y-5">
          <h2 id="wall" className="text-2xl font-extrabold text-[#01202B]">
            Results wall
          </h2>
          <ResultsWall extra={extra} />
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#01202B]">Student Voices</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {HIND_GURU_SITE_DATA.testimonials.map((t) => (
              <div key={t.id} className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
                <div className="flex items-center gap-3">
                  {topperPhoto(t.studentName.split(" (")[0] ?? "") && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={topperPhoto(t.studentName.split(" (")[0] ?? "")}
                      alt=""
                      loading="lazy"
                      className="h-10 w-10 shrink-0 rounded-full bg-[#ECF8EE] object-cover object-top"
                    />
                  )}
                  <div className="text-xs font-extrabold text-[#1E7330]">— {t.studentName}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
