"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { fromDb, splitScore, wallEntries, type ClientResultEntry } from "../../lib/results";
import { topperPhoto } from "../../lib/topperPhotos";

type Topper = { name: string; score: string; exam: string; tab: "NEET" | "IIT-JEE" | "Class 10" };

const R = HIND_GURU_SITE_DATA.prospectus2026.results2026;

const TOPPERS: Topper[] = [
  ...R.neet2024.slice(0, 4).map((t) => ({ name: t.name, score: t.score, exam: t.exam, tab: "NEET" as const })),
  ...R.neet2026.slice(0, 3).map((t) => ({ name: t.name, score: t.score, exam: t.exam, tab: "NEET" as const })),
  ...R.neet2025.slice(0, 1).map((t) => ({ name: t.name, score: t.score, exam: t.exam, tab: "NEET" as const })),
  ...R.jee2025.slice(0, 4).map((t) => ({ name: t.name, score: t.score, exam: t.exam, tab: "IIT-JEE" as const })),
  ...R.class10_2026.slice(0, 4).map((t) => ({ name: t.name, score: t.score, exam: t.note, tab: "Class 10" as const })),
];

const TABS = ["All", "NEET", "IIT-JEE", "Class 10"] as const;

const TONES: Record<Topper["tab"], { bg: string; fg: string }> = {
  NEET: { bg: "#E9E5FF", fg: "#5B3FD6" },
  "IIT-JEE": { bg: "#FFF1DB", fg: "#C46A00" },
  "Class 10": { bg: "#D5F8EA", fg: "#08805A" },
};

export type ResultsTab = (typeof TABS)[number];

const CURATED_ALL = [0, 8, 12, 1, 4, 13, 9, 2].map((i) => TOPPERS[i]!);

/** Admin-added results (newest year first) go in front of the prospectus toppers. */
function withExtra(extra: ClientResultEntry[]): Topper[] {
  const unique = new Set(wallEntries(extra).map((e) => e.key));
  return fromDb(extra)
    .filter((e) => unique.has(e.key))
    .filter((e): e is typeof e & { exam: Topper["tab"] } => e.exam === "NEET" || e.exam === "IIT-JEE" || e.exam === "Class 10")
    .sort((a, b) => b.year - a.year)
    .map((e) => ({ name: e.name, score: e.detail ? `${e.score} (${e.detail})` : e.score, exam: e.label, tab: e.exam }));
}

/** `compact`: phones show only the first 4 toppers (the rest appear from sm up). */
export function ResultsShowcase({ initialTab = "All", extra = [], compact = false }: { initialTab?: ResultsTab; extra?: ClientResultEntry[]; compact?: boolean }) {
  const [tab, setTab] = useState<ResultsTab>(initialTab);
  const added = withExtra(extra);
  const seen = new Set<string>();
  const list = (tab === "All" ? [...added.slice(0, 4), ...CURATED_ALL] : [...added, ...TOPPERS].filter((t) => t.tab === tab))
    .filter((t) => {
      const k = `${t.tab}-${t.name}-${t.exam}`;
      return !seen.has(k) && !!seen.add(k);
    })
    .slice(0, 8);

  return (
    <div>
      <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            aria-pressed={t === tab}
            className={`shrink-0 rounded-md border ${compact ? "px-4 py-1.5 lg:py-1" : "px-5 py-2"} text-sm transition ${
              t === tab ? "border-[#01202B] bg-[#01202B] font-medium text-white" : "border-slate-200 bg-white text-[#01202B] hover:border-slate-400"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <motion.div layout className={`${compact ? "mt-4 lg:mt-3 lg:gap-3" : "mt-6"} grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4`}>
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((t, i) => {
            const { big, small } = splitScore(t.score);
            const tone = TONES[t.tab];
            const photo = topperPhoto(t.name);
            const initial = t.name.replace(/^(Mohd\.|Md\.)\s*/, "")[0];
            return (
              <motion.div
                key={`${t.tab}-${t.name}-${t.exam}`}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className={`${compact && i >= 4 ? "hidden sm:block " : ""}group relative overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-[0_18px_36px_-20px_rgba(20,83,45,0.45)]`}
              >
                <div aria-hidden="true" className={`${compact ? "h-1" : "h-1.5"} w-full`} style={{ background: `linear-gradient(90deg, ${tone.fg}, ${tone.fg}55)` }} />
                {compact && (
                  <div className="hidden items-center gap-3 px-3.5 py-2.5 md:flex">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-[15px] font-semibold"
                      style={{ backgroundColor: tone.bg, color: tone.fg }}
                    >
                      {photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={photo} alt={t.name} loading="lazy" className="h-full w-full object-cover object-top" />
                      ) : (
                        initial
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[14px] font-semibold text-[#01202B]">{t.name}</div>
                      <div className="truncate text-[11.5px] text-slate-500">{t.exam}</div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="text-[18px] font-bold leading-tight tracking-tight" style={{ color: tone.fg }}>
                        {big}
                      </div>
                      {small && <div className="whitespace-nowrap text-[10.5px] text-slate-400">{small}</div>}
                    </div>
                  </div>
                )}
                <div className={compact ? "md:hidden" : undefined}>
                  <div className="flex items-center gap-3 px-4 pt-4">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full text-base font-semibold"
                    style={{ backgroundColor: tone.bg, color: tone.fg }}
                  >
                    {photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={photo} alt={t.name} loading="lazy" className="h-full w-full object-cover object-top" />
                      ) : (
                        initial
                      )}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[15px] font-semibold text-[#01202B]">{t.name}</div>
                    <div className="truncate text-[12px] text-slate-500">{t.exam}</div>
                  </div>
                </div>
                <div className="mt-4 border-t border-dashed border-slate-200 px-4 py-3">
                  <div className="text-[24px] font-bold leading-tight tracking-tight" style={{ color: tone.fg }}>
                    {big}
                  </div>
                  <div className="mt-0.5 min-h-[18px] truncate text-[12px] text-slate-500">{small}</div>
                </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
