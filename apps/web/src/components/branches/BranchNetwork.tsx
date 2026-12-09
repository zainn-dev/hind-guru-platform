"use client";

import { useState } from "react";
import { MapPin, Navigation, Phone } from "lucide-react";

import { WorldMap, type MapPoint } from "@/components/ui/map";
import { Mark } from "../Mark";
import { BRANCH_MAP, INDIA_INSET } from "./branchMapData";
import { BRANCHES, directionsHref } from "./branches";

const HQ = BRANCHES.find((b) => b.hq) ?? BRANCHES[0]!;
const point = (b: (typeof BRANCHES)[number]): MapPoint => ({
  id: b.id,
  ...BRANCH_MAP.pins[b.id],
  label: b.hq ? `${b.city} · HQ` : b.city,
  side: b.side,
  emphasis: b.hq,
});
// Arcs from the head office out to every other city.
const ARCS = BRANCHES.filter((b) => b.id !== HQ.id).map((b) => ({ start: point(HQ), end: point(b) }));
const CENTRE_COUNT = BRANCHES.reduce((n, b) => n + b.centres.length, 0);

/** Little India silhouette with the zoomed area boxed, so the big map has context. */
function IndiaInset() {
  const { width: W, height: H, focus, dots } = INDIA_INSET;
  return (
    <div className="absolute bottom-2 right-2 z-[2] rounded-xl border border-[#D6ECDA] bg-white/90 p-1 shadow-sm sm:bottom-4 sm:right-4 sm:p-2">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-[58px] w-auto sm:h-[104px]" role="img" aria-label="Map of India; the box marks Delhi NCR and western Uttar Pradesh">
        <path d={dots} fill="none" stroke="rgba(20, 83, 45, 0.45)" strokeWidth={0.6} strokeLinecap="round" strokeDasharray="0 1" />
        <rect x={focus.x} y={focus.y} width={focus.w} height={focus.h} rx={1} fill="rgba(255, 212, 71, 0.35)" stroke="#F2BE1A" strokeWidth={0.9} />
      </svg>
      <div className="mt-0.5 text-center text-[9px] font-semibold uppercase tracking-wider text-[#1E7330] sm:text-[10px]">India</div>
    </div>
  );
}

/**
 * "Our branches": a dotted map of Delhi NCR + U.P. with arcs from the head office to each city,
 * beside a list of every centre with directions. Hovering either side highlights the other.
 */
export function BranchNetwork({ className = "" }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section aria-labelledby="branches-h" className={`section ${className}`}>
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#ECF8EE] px-3 py-1 text-[12.5px] font-semibold text-[#1E7330]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Our branches
          </span>
          <h2 id="branches-h" className="mt-3 text-[26px] font-semibold leading-[1.3] text-[#01202B] sm:text-[30px] lg:text-[36px]">
            Find a Hind Guru centre <Mark>near you</Mark>
          </h2>
          <p className="mt-3 text-[15px] text-slate-700">
            {CENTRE_COUNT} centres in {BRANCHES.length} cities across Delhi and Uttar Pradesh, run from our head office in Okhla, New Delhi.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Map */}
          <div className="relative overflow-hidden rounded-3xl border border-[#D6ECDA] bg-gradient-to-br from-[#F3FAF4] via-white to-[#ECF8EE] p-2 shadow-[0_10px_40px_-20px_rgba(20,83,45,0.35)] sm:p-4 lg:col-span-7 lg:sticky lg:top-28">
            <WorldMap
              map={BRANCH_MAP}
              dots={ARCS}
              lineColor="#2E9E44"
              active={active}
              onActiveChange={setActive}
            >
              <IndiaInset />
            </WorldMap>
            <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-3 rounded-full border border-[#D6ECDA] bg-white/90 px-3 py-1 text-[11px] font-medium text-slate-600 sm:right-4 sm:top-4">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-[#14532D] bg-[#FFD447]" aria-hidden="true" /> Head office
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2E9E44]" aria-hidden="true" /> Branch
              </span>
            </div>
          </div>

          {/* List */}
          <ul className="space-y-3 lg:col-span-5" onPointerLeave={() => setActive(null)}>
            {BRANCHES.map((b, i) => {
              const on = active === b.id;
              return (
                <li
                  key={b.id}
                  onPointerEnter={() => setActive(b.id)}
                  onFocus={() => setActive(b.id)}
                  onBlur={() => setActive(null)}
                  className={`rounded-2xl border bg-white p-4 transition-all duration-200 ${
                    on ? "border-[#2E9E44] shadow-[0_8px_24px_-14px_rgba(20,83,45,0.6)]" : "border-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[13px] font-bold transition-colors ${
                        b.hq ? "bg-[#FFD447] text-[#14532D]" : on ? "bg-[#2E9E44] text-white" : "bg-[#ECF8EE] text-[#1E7330]"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <h3 className="min-w-0 flex-1 text-[15.5px] font-semibold text-[#01202B]">{b.city}</h3>
                    {b.hq && <span className="rounded-full bg-[#14532D] px-2 py-0.5 text-[10.5px] font-semibold text-[#FFD447]">Head office</span>}
                  </div>
                  <ul className="mt-2.5 space-y-2.5 pl-11">
                    {b.centres.map((c) => (
                      <li key={c.name} className="text-[13.5px]">
                        <div className="font-medium text-[#1E7330]">{c.name}</div>
                        <div className="leading-relaxed text-slate-600">{c.address}</div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                          <a
                            href={directionsHref(c.address)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-[#2E9E44] hover:text-[#14532D] hover:underline"
                          >
                            <Navigation className="h-3.5 w-3.5" aria-hidden="true" /> Get directions
                          </a>
                          {c.phone && (
                            <span className="inline-flex items-center gap-1 text-slate-600">
                              <Phone className="h-3.5 w-3.5 text-[#2E9E44]" aria-hidden="true" /> {c.phone}
                            </span>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
