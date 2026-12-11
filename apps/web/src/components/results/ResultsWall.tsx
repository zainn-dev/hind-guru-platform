"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { EXAM_TONES, wallEntries, type ClientResultEntry, type WallEntry } from "../../lib/results";
import { topperPhoto } from "../../lib/topperPhotos";

const ALL = "All";
const PAGE = 24;

/** Filterable results wall: exam tabs, year chips, name search and a live count. */
export function ResultsWall({ extra }: { extra: ClientResultEntry[] }) {
  const entries = useMemo(() => wallEntries(extra), [extra]);
  const exams = useMemo(() => [ALL, ...(["NEET", "IIT-JEE", "Class 10", "Class 12", "Other"] as const).filter((x) => entries.some((e) => e.exam === x))], [entries]);
  const [exam, setExam] = useState<string>(ALL);
  const [year, setYear] = useState<number | typeof ALL>(ALL);
  const [q, setQ] = useState("");
  const [limit, setLimit] = useState(PAGE);

  const byExam = entries.filter((e) => exam === ALL || e.exam === exam);
  const years = Array.from(new Set(byExam.map((e) => e.year))).sort((a, b) => b - a);
  const activeYear = year !== ALL && years.includes(year) ? year : ALL;
  const needle = q.trim().toLowerCase();
  const shown = byExam.filter((e) => (activeYear === ALL || e.year === activeYear) && (!needle || e.name.toLowerCase().includes(needle)));

  const chip = (active: boolean) =>
    `shrink-0 rounded-md border px-4 py-1.5 text-sm transition ${
      active ? "border-[#01202B] bg-[#01202B] font-medium text-white" : "border-slate-200 bg-white text-[#01202B] hover:border-slate-400"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar" role="group" aria-label="Exam">
          {exams.map((x) => (
            <button key={x} type="button" aria-pressed={exam === x} className={chip(exam === x)} onClick={() => { setExam(x); setLimit(PAGE); }}>
              {x}
              <span className={`ml-1.5 text-[12px] ${exam === x ? "text-white/70" : "text-slate-500"}`}>
                {x === ALL ? entries.length : entries.filter((e) => e.exam === x).length}
              </span>
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:w-64">
          <span className="sr-only">Search by name</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm focus:border-[#2E9E44] focus:outline-none focus:ring-2 focus:ring-[#2E9E44]/20"
          />
        </label>
      </div>

      {years.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar" role="group" aria-label="Year">
          {[ALL, ...years].map((y) => (
            <button key={y} type="button" aria-pressed={activeYear === y} className={chip(activeYear === y)} onClick={() => { setYear(y as number | typeof ALL); setLimit(PAGE); }}>
              {y === ALL ? "All years" : y}
            </button>
          ))}
        </div>
      )}

      <p className="mt-5 text-[14px] text-slate-600" aria-live="polite">
        Showing <strong className="text-[#01202B]">{shown.length}</strong> {shown.length === 1 ? "achiever" : "achievers"}
        {exam !== ALL && ` in ${exam}`}
        {activeYear !== ALL && ` · ${activeYear}`}
      </p>

      {shown.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">No results match this filter.</p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-6">
          {shown.slice(0, limit).map((e) => (
            <ResultCard key={e.key} e={e} />
          ))}
        </ul>
      )}

      {shown.length > limit && (
        <div className="mt-6 text-center">
          <button type="button" className="btn-secondary" onClick={() => setLimit((l) => l + PAGE)}>
            Show more ({shown.length - limit} left)
          </button>
        </div>
      )}
    </div>
  );
}

function ResultCard({ e }: { e: WallEntry }) {
  const tone = EXAM_TONES[e.exam];
  const photo = topperPhoto(e.name);
  return (
    <li className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center gap-3 px-3.5 pt-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-sm font-semibold" style={{ backgroundColor: tone.bg, color: tone.fg }}>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={e.name} loading="lazy" className="h-full w-full object-cover object-top" />
          ) : (
            e.name.replace(/^(Mohd\.?|Md\.)\s*/, "")[0]
          )}
        </span>
        <div className="min-w-0">
          <div className="truncate text-[14px] font-semibold text-[#01202B]">{e.name}</div>
          <div className="truncate text-[11.5px] text-slate-500">{e.label}</div>
        </div>
      </div>
      <div className="mt-3 flex-1 border-t border-dashed border-slate-200 px-3.5 py-2.5">
        <div className="text-[18px] font-semibold leading-tight" style={{ color: tone.fg }}>
          {e.score}
        </div>
        <div className="mt-0.5 line-clamp-2 min-h-[16px] text-[11.5px] text-slate-500">{e.detail}</div>
      </div>
    </li>
  );
}
