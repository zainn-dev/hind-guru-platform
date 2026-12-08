import React from "react";
import { PageHero } from "./PageHero";

export type LegalSection = { heading: string; body: React.ReactNode };

export function LegalPage({
  crumb,
  title,
  description,
  updated,
  sections,
}: {
  crumb: string;
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero crumb={crumb} eyebrow="Legal" title={title} description={description} />
      <div className="container-page py-10 sm:py-14">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold text-slate-500 mb-6">Last updated: {updated}</p>
          <div className="space-y-4">
            {sections.map((s, i) => (
              <section key={s.heading} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
                <h2 className="text-lg font-extrabold text-[#01202B] flex items-center gap-3">
                  <span className="h-7 w-7 shrink-0 rounded-full bg-[#ECF8EE] text-[#1E7330] text-xs font-extrabold flex items-center justify-center">
                    {i + 1}
                  </span>
                  {s.heading}
                </h2>
                <div className="mt-3 text-sm text-slate-600 leading-relaxed space-y-2">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
