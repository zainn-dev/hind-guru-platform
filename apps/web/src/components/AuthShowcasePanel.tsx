"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, ShieldCheck } from "lucide-react";
import { Scholar2DCharacter } from "./characters/HindGuruCharacters";

const SUBJECT_TIPS = [
  {
    label: "Biology",
    tip: "Line-by-line NCERT mastery scores 340+ in NEET!",
  },
  {
    label: "Physics",
    tip: "Visualize Free-Body Diagrams before solving.",
  },
  {
    label: "Chemistry",
    tip: "Master electron flow & carbocation stability.",
  },
  {
    label: "90% Aid",
    tip: "Up to 90% merit scholarships open for batches!",
  },
];

export function AuthShowcasePanel({ mode }: { mode: "login" | "register" }) {
  const [tipIdx, setTipIdx] = useState(0);
  const current = SUBJECT_TIPS[tipIdx] ?? SUBJECT_TIPS[0];

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-[26px] p-5 sm:p-6 overflow-hidden bg-gradient-to-br from-[#363C7A] via-[#272D63] to-[#17254E] text-white shadow-[0_24px_54px_-14px_rgba(23,37,78,0.45)] h-full flex flex-col justify-between gap-3.5"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#38BDF8]/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-[#FFD447]/15 blur-2xl"
      />

      <div className="relative z-10 space-y-1.5">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[10px] font-bold tracking-wider text-[#FFD447]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFD447]" />
          THE HIND GURU ACADEMY • NEW DELHI
        </div>

        <h2 className="text-xl sm:text-[23px] font-extrabold leading-snug tracking-tight">
          {mode === "login"
            ? "Welcome back to your classroom."
            : "Start your prep with top gurus."}
        </h2>
        <p className="text-xs text-white/75 leading-relaxed">
          {mode === "login"
            ? "Lectures, weekly NTA tests, study notes & 1-on-1 doubt clearing."
            : "NEET-UG, IIT-JEE, CUET, CLAT, UPSC & Foundation with up to 90% scholarships."}
        </p>
      </div>

      {/* Compact Interactive Animated 2D Scholar Stage */}
      <div
        onClick={() => setTipIdx((prev) => (prev + 1) % SUBJECT_TIPS.length)}
        className="relative z-10 rounded-[20px] bg-white/95 text-[#162230] px-3.5 py-3 shadow-inner cursor-pointer overflow-hidden"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#363C7A]/10 px-2.5 py-0.5 text-[10px] font-extrabold text-[#363C7A]">
            <GraduationCap className="h-3 w-3" /> GURU COMPANION
          </span>
          <span className="text-[10px] font-bold text-[#363C7A]/70">Tap for tip</span>
        </div>

        <div className="h-[188px] flex items-center justify-center overflow-hidden">
          <Scholar2DCharacter
            className="scale-[0.68] origin-center"
            message={current?.tip ?? "Learn. Practice. Achieve!"}
          />
        </div>

        {/* Compact Single-Row Subject Tip Pills */}
        <div className="flex flex-wrap justify-center gap-1.5">
          {SUBJECT_TIPS.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setTipIdx(idx);
              }}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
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

      {/* Compact Campus Stats Strip */}
      <div className="relative z-10 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-white/10 border border-white/15 px-2 py-2">
          <div className="text-sm font-extrabold text-[#FFD447]">30+</div>
          <div className="text-[10px] font-semibold text-white/80">Expert Faculty</div>
        </div>
        <div className="rounded-xl bg-white/10 border border-white/15 px-2 py-2">
          <div className="text-sm font-extrabold text-white flex items-center justify-center gap-1">
            <BookOpen className="h-3.5 w-3.5 text-[#FFD447]" /> 1000+
          </div>
          <div className="text-[10px] font-semibold text-white/80">Library Books</div>
        </div>
        <div className="rounded-xl bg-white/10 border border-white/15 px-2 py-2">
          <div className="text-sm font-extrabold text-white flex items-center justify-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-[#63E6BE]" /> 24/7
          </div>
          <div className="text-[10px] font-semibold text-white/80">Online Support</div>
        </div>
      </div>
    </motion.div>
  );
}
