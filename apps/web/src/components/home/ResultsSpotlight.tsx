"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Award, Medal, Trophy } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { splitScore, type ClientResultEntry } from "../../lib/results";
import { ResultsShowcase } from "./ResultsShowcase";

const R = HIND_GURU_SITE_DATA.prospectus2026.results2026;

type Star = {
  key: string;
  label: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  name: string;
  exam: string;
  detail: string;
  icon: typeof Trophy;
  featured?: boolean;
};

/** The three headline results, straight from the prospectus data. */
const STARS: Star[] = (() => {
  const neet = R.neet2024[0]!;
  const jee = R.jee2025[0]!;
  const c10 = R.class10_2026[0]!;
  const n = splitScore(neet.score);
  const j = splitScore(jee.score);
  const c = splitScore(c10.score);
  return [
    { key: "neet", label: "Top NEET score", value: parseInt(n.big, 10), suffix: "/720", name: neet.name, exam: neet.exam, detail: n.small, icon: Medal },
    { key: "jee", label: "Top JEE rank", value: parseInt(j.big.replace(/\D/g, ""), 10), prefix: "AIR ", name: jee.name, exam: jee.exam, detail: j.small, icon: Trophy, featured: true },
    { key: "c10", label: "Board topper", value: parseFloat(c.big), decimals: 1, suffix: "%", name: c10.name, exam: "Class 10 · 2026", detail: c10.note, icon: Award },
  ];
})();

/** Counts up from 0 the first time it scrolls into view. */
function CountUp({ to, decimals = 0, prefix = "", suffix = "", suffixClass = "" }: { to: number; decimals?: number; prefix?: string; suffix?: string; suffixClass?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const dur = 1400;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {v.toFixed(decimals)}
      {suffix && <span className={`ml-0.5 text-[0.5em] font-semibold ${suffixClass}`}>{suffix}</span>}
    </span>
  );
}

/**
 * Home page results band: a dark green spotlight with the three headline results
 * (top NEET score, JEE Advanced AIR 334, board topper) and the full toppers wall under it.
 */
export function ResultsSpotlight({ extra = [] }: { extra?: ClientResultEntry[] }) {
  return (
    <section aria-labelledby="results-h" className="relative overflow-hidden bg-[#0B2E17] py-16 text-white sm:py-20">
      {/* glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(520px circle at 0% 0%, rgba(46,158,68,0.35), transparent 70%), radial-gradient(600px circle at 100% 100%, rgba(255,212,71,0.16), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD447]/40 bg-[#FFD447]/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-wider text-[#FFD447]">
              <Trophy className="h-3.5 w-3.5" aria-hidden="true" /> Results 2024–26
            </span>
            <h2 id="results-h" className="mt-4 text-[28px] font-semibold leading-[1.25] sm:text-[34px] lg:text-[42px]">
              Inspired students. Inspired{" "}
              <span className="relative whitespace-nowrap text-[#FFD447]">
                results
                <svg aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-1.5 left-0 h-2.5 w-full">
                  <path d="M2 9C50 3 150 2 198 7" fill="none" stroke="#FFD447" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
                </svg>
              </span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/75">
              Our results reflect the passion, hard work and effort of our students and teachers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/results"
              className="inline-flex items-center gap-2 rounded-full bg-[#FFD447] px-5 py-2.5 text-sm font-semibold text-[#14532D] shadow-[0_10px_30px_-10px_rgba(255,212,71,0.7)] transition hover:-translate-y-0.5 hover:bg-[#ffdd66]"
            >
              View all results <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/5"
            >
              Explore courses
            </Link>
          </div>
        </div>

        {/* headline results */}
        <div className="mt-10 grid gap-4 md:grid-cols-3 md:items-stretch md:gap-5">
          {STARS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-3xl p-6 sm:p-7 ${
                  s.featured
                    ? "order-first bg-gradient-to-br from-[#FFD447] via-[#F7C531] to-[#E9A800] text-[#14532D] shadow-[0_30px_60px_-25px_rgba(255,212,71,0.75)] ring-1 ring-[#FFE58A] md:order-none md:-my-3 md:py-9"
                    : "border border-white/12 bg-white/[0.06]"
                }`}
              >
                {/* shine sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
                />
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      s.featured ? "bg-[#14532D] text-[#FFD447]" : "bg-white/10 text-white/80"
                    }`}
                  >
                    {s.label}
                  </span>
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-2xl ${s.featured ? "bg-[#14532D] text-[#FFD447]" : "bg-[#FFD447]/15 text-[#FFD447]"}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <div
                  className={`mt-5 font-bold leading-none tracking-tight ${s.featured ? "text-[56px] sm:text-[64px]" : "text-[46px] sm:text-[52px]"}`}
                >
                  <CountUp to={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} suffixClass={s.featured ? "text-[#14532D]/60" : "text-white/60"} />
                </div>
                <div className={`mt-5 border-t pt-4 ${s.featured ? "border-[#14532D]/20" : "border-white/10"}`}>
                  <div className={`text-[18px] font-semibold ${s.featured ? "text-[#14532D]" : "text-white"}`}>{s.name}</div>
                  <div className={`mt-0.5 text-[13px] ${s.featured ? "text-[#14532D]/75" : "text-white/60"}`}>
                    {s.exam}
                    {s.detail ? ` · ${s.detail}` : ""}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* full wall */}
        <div className="mt-12 rounded-3xl bg-white p-4 text-[#01202B] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] sm:p-6">
          <ResultsShowcase extra={extra} />
        </div>
      </div>
    </section>
  );
}
