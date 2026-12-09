"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { Mark } from "../Mark";
import { useContact } from "../SiteContentProvider";
import { FanDeckCard, type DeckCard } from "../ui/fan-deck-card";
import { TOPPER_CARDS, type TopperCardData } from "./topperCards";

/** Card backgrounds, cycling through the logo greens with one warm yellow card. */
const TINTS = [
  "linear-gradient(150deg, #2E9E44 0%, #14532D 100%)",
  "linear-gradient(150deg, #1E7330 0%, #0D3B20 100%)",
  "linear-gradient(150deg, #FFD447 0%, #F2BE1A 100%)",
];

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

/** The picture half of a topper card: photo (or initials), the score as the headline. */
function TopperArt({ t, light }: { t: TopperCardData; light: boolean }) {
  const ink = light ? "#14532D" : "#FFFFFF";
  return (
    <span className="absolute inset-0 flex flex-col justify-between p-4" style={{ color: ink }}>
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full"
        style={{ background: light ? "rgba(255,255,255,0.35)" : "rgba(255,212,71,0.18)" }}
      />
      <span className="relative flex items-center gap-3">
        {t.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={t.photo} alt="" className="h-14 w-14 rounded-full object-cover ring-2 ring-white/80" />
        ) : (
          <span
            className="grid h-14 w-14 place-items-center rounded-full text-lg font-extrabold ring-2"
            style={{
              background: light ? "#14532D" : "#FFFFFF",
              color: light ? "#FFD447" : "#1E7330",
              borderColor: "transparent",
            }}
          >
            {initials(t.name)}
          </span>
        )}
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] opacity-90">Hind Guru topper</span>
      </span>
      <span className="relative">
        <span
          className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold"
          style={{ background: light ? "#14532D" : "#FFD447", color: light ? "#FFFFFF" : "#14532D" }}
        >
          ★ Result
        </span>
        <span className="mt-1 block text-[28px] font-extrabold leading-tight sm:text-[32px]">{t.score}</span>
      </span>
    </span>
  );
}

const TOPPER_DECK: DeckCard[] = TOPPER_CARDS.map((t, i) => {
  const tint = TINTS[i % TINTS.length]!;
  return {
    id: t.id,
    title: t.name,
    meta: t.meta,
    blurb: `${t.detail} · Batch: ${t.batch}`,
    tint,
    art: <TopperArt t={t} light={tint.includes("#FFD447")} />,
  };
});
const TOPPER_HREF = new Map(TOPPER_CARDS.map((t) => [t.id, t.href]));

/** Home hero: "Learn. Practice. Achieve." on the left, the swipeable topper deck on the right. */
export function HomeHero() {
  const { brand, stats } = HIND_GURU_SITE_DATA;
  const { prospectusUrl } = useContact();
  return (
    <section className="relative overflow-x-clip bg-white pb-6 pt-8 sm:pt-10 lg:pb-8">
      <div className="container-page grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#ECF8EE] px-3.5 py-1.5 text-[13px] font-medium text-[#1E7330]">
            <span className="h-2 w-2 rounded-full bg-[#FFD447]" />
            Admissions open 2026–27 · Okhla, New Delhi
          </span>

          <h1 className="mt-5 text-[40px] font-semibold leading-[1.12] text-[#01202B] sm:text-[52px] lg:text-[58px]">
            Learn. <Mark>Practice.</Mark> Achieve.
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-[17px]">{brand.heroSupportingText}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/courses" className="btn-primary">
              Explore courses <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={prospectusUrl} download="The-Hind-Guru-Academy-Prospectus-2026.pdf" className="btn-secondary">
              <FileDown className="h-4 w-4" /> Prospectus 2026
            </a>
          </div>

          <dl className="mt-9 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-[#F8F8F8] px-3 py-3.5">
                <dd className="text-[20px] font-semibold text-[#1E7330]">{s.value}</dd>
                <dt className="mt-0.5 text-[12px] leading-snug text-slate-500">{s.label}</dt>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="min-w-0 lg:col-span-5"
        >
          <FanDeckCard
            cards={TOPPER_DECK}
            label="Hind Guru toppers"
            theme="paper"
            action={(c) => (
              <>
                <Link href={TOPPER_HREF.get(c.id) ?? "/courses"} className="btn-primary !px-4 !py-2 text-sm">
                  Join this batch
                </Link>
                <Link href="/results" className="btn-secondary !px-4 !py-2 text-sm">
                  View results
                </Link>
              </>
            )}
          />
        </motion.div>
      </div>
    </section>
  );
}
