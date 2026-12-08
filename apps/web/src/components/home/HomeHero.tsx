"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileDown } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { Mark } from "../Mark";
import { StackedProfileDeck, type StackedProfileCard } from "./StackedProfileDeck";
import { TOPPER_CARDS } from "./topperCards";

const TOPPER_DECK: StackedProfileCard[] = TOPPER_CARDS.map((t) => ({
  id: t.id,
  name: t.name,
  subtitle: t.meta,
  badge: `★ ${t.score}`,
  tags: [t.detail],
  metric: `Batch: ${t.batch}`,
  primaryLabel: "Join this batch",
  secondaryLabel: "View result",
  href: t.href,
  secondaryHref: "/results",
  photo: t.photo || undefined,
}));

/** Home hero: "Learn. Practice. Achieve." on the left, the swipeable topper deck on the right. */
export function HomeHero() {
  const { brand, stats } = HIND_GURU_SITE_DATA;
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
            <a href="/docs/hind-guru-prospectus-2026.pdf" download="The-Hind-Guru-Academy-Prospectus-2026.pdf" className="btn-secondary">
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
          <StackedProfileDeck cards={TOPPER_DECK} label="Hind Guru toppers" />
        </motion.div>
      </div>
    </section>
  );
}
