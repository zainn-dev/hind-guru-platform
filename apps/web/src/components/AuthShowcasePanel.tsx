"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";
import { Scholar2DCharacter } from "./characters/HindGuruCharacters";

const SUBJECT_TIPS = [
  {
    label: "Biology • NCERT",
    tip: "Line-by-line NCERT mastery scores 340+ in NEET!",
  },
  {
    label: "Physics • Concepts",
    tip: "Visualize Free-Body Diagrams before solving equations.",
  },
  {
    label: "Chemistry • Organic",
    tip: "Track electron flow & carbocation stability first.",
  },
  {
    label: "Scholarship • 90%",
    tip: "Up to 90% merit scholarships open for new batches!",
  },
];

export function AuthShowcasePanel({ mode }: { mode: "login" | "register" }) {
  const [tipIdx, setTipIdx] = useState(0);
  const current = SUBJECT_TIPS[tipIdx] ?? SUBJECT_TIPS[0];

  return (
    <motion.div
      initial={{ opacity: 0, x: -18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-[32px] p-6 sm:p-8 overflow-hidden bg-gradient-to-br from-[#363C7A] via-[#272D63] to-[#17254E] text-white shadow-[0_28px_60px_-14px_rgba(23,37,78,0.45)]"
    >
      {/* Ambient background glow + subtle architectural rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#38BDF8]/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#FFD447]/15 blur-2xl"
      />

      <div className="relative z-10 space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[11px] font-bold tracking-wide text-[#FFD447]">
          <Sparkles className="h-3.5 w-3.5" />
          THE HIND GURU ACADEMY • OKHLA, NEW DELHI
        </div>

        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight">
            {mode === "login"
              ? "Welcome back to your classroom."
              : "Start your preparation with top mentors."}
          </h2>
          <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-md">
            {mode === "login"
              ? "Pick up your lectures, weekly NTA test series, curated notes, and 1-on-1 faculty doubt sessions."
              : "Enroll for NEET-UG, IIT-JEE, CUET, CLAT, UPSC & Foundation with up to 90% merit scholarships."}
          </p>
        </div>

        {/* Interactive Animated 2D Scholar Stage */}
        <div
          onClick={() => setTipIdx((prev) => (prev + 1) % SUBJECT_TIPS.length)}
          className="relative rounded-[24px] bg-white/95 text-[#162230] p-4 sm:p-5 shadow-inner cursor-pointer overflow-hidden"
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#363C7A]/10 px-3 py-1 text-[10px] font-extrabold text-[#363C7A]">
              <GraduationCap className="h-3 w-3" /> GURU COMPANION
            </span>
            <span className="text-[11px] font-bold text-[#363C7A]/70">Tap to switch tip</span>
          </div>

          <div className="flex justify-center py-1">
            <Scholar2DCharacter message={current?.tip ?? "Learn. Practice. Achieve!"} />
          </div>

          {/* Interactive Subject Pill Selector */}
          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {SUBJECT_TIPS.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setTipIdx(idx);
                }}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                  idx === tipIdx
                    ? "bg-[#363C7A] text-[#FFD447] shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Authentic Campus Highlights Strip */}
        <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
          <div className="rounded-2xl bg-white/10 border border-white/15 px-2.5 py-2.5">
            <div className="text-base sm:text-lg font-extrabold text-[#FFD447]">30+</div>
            <div className="text-[10px] sm:text-[11px] font-semibold text-white/80">
              Expert Teachers
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 px-2.5 py-2.5">
            <div className="text-base sm:text-lg font-extrabold text-white flex items-center justify-center gap-1">
              <BookOpen className="h-4 w-4 text-[#FFD447]" /> 1000+
            </div>
            <div className="text-[10px] sm:text-[11px] font-semibold text-white/80">
              Library Titles
            </div>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 px-2.5 py-2.5">
            <div className="text-base sm:text-lg font-extrabold text-white flex items-center justify-center gap-1">
              <ShieldCheck className="h-4 w-4 text-[#63E6BE]" /> 24/7
            </div>
            <div className="text-[10px] sm:text-[11px] font-semibold text-white/80">
              Mentor Support
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
