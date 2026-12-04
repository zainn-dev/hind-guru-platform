"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Award,
  CheckCircle2,
  GraduationCap,
  Play,
  Trophy,
  X,
} from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";

export interface HeroTopperCard {
  id: string;
  badge: string;
  name: string;
  program: string;
  highlight: string;
  shortLine: string;
  quote: string;
  imageUrl: string;
  batch: string;
}

const HERO_TOPPERS: HeroTopperCard[] = [
  {
    id: "topper-fahad",
    badge: "NEET-UG",
    name: "Fahad",
    program: "NEET-UG Medical Achiever",
    highlight: "Okhla Batch • Top Medical Ranker",
    shortLine: "Focused teachers & daily practice",
    quote: HIND_GURU_SITE_DATA.testimonials[0].quote,
    imageUrl: "https://thehindguru.com/images/achievement-cover.jpg",
    batch: "One Year Medical Program",
  },
  {
    id: "topper-abdurehman",
    badge: "ACHIEVER",
    name: "Abdurehman",
    program: "Preferred College Selection",
    highlight: "Target Batch • Delhi Campus",
    shortLine: "Focused mentorship & resources",
    quote: HIND_GURU_SITE_DATA.testimonials[1].quote,
    imageUrl: "https://thehindguru.com/images/about/about.jpg",
    batch: "Two Year Classroom Batch",
  },
  {
    id: "topper-iffat",
    badge: "IIT-JEE",
    name: "Iffat",
    program: "IIT-JEE & Boards Scholar",
    highlight: "Science & Analytical Merit",
    shortLine: "Supportive & motivating peers",
    quote: HIND_GURU_SITE_DATA.testimonials[2].quote,
    imageUrl: "https://thehindguru.com/images/5.jpg",
    batch: "Integrated JEE Classroom",
  },
];

export function HeroTopperDeck() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedTopper, setSelectedTopper] = useState<HeroTopperCard | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Smooth spring-driven pointer tracking for silky hover parallax & tilt
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 20, mass: 0.8 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 20, mass: 0.8 });

  const centerRotateY = useTransform(smoothX, [-1, 1], [-8, 8]);
  const centerRotateX = useTransform(smoothY, [-1, 1], [6, -6]);
  const centerShiftX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const centerShiftY = useTransform(smoothY, [-1, 1], [-6, 6]);

  const leftWingShiftX = useTransform(smoothX, [-1, 1], [-20, 8]);
  const leftWingShiftY = useTransform(smoothY, [-1, 1], [6, -6]);
  const rightWingShiftX = useTransform(smoothX, [-1, 1], [-8, 20]);
  const rightWingShiftY = useTransform(smoothY, [-1, 1], [-6, 6]);

  const pillDriftX = useTransform(smoothX, [-1, 1], [8, -8]);
  const pillDriftY = useTransform(smoothY, [-1, 1], [5, -5]);

  useEffect(() => {
    if (isHovered || selectedTopper) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_TOPPERS.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isHovered, selectedTopper]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  }

  function handlePointerLeave() {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  }

  const total = HERO_TOPPERS.length;

  function getSlot(index: number): "center" | "left" | "right" {
    const diff = (index - activeIdx + total) % total;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    return "left";
  }

  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none">
      {/* Main interactive stage */}
      <div
        ref={containerRef}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative h-[395px] sm:h-[445px] flex items-center justify-center perspective-[1200px]"
      >
        {/* Reference-matched luminous sky/cyan ambient halo + 2 concentric orbit circles + blue dot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-[380px] w-[380px] sm:h-[470px] sm:w-[470px] rounded-full bg-[radial-gradient(circle_at_64%_38%,rgba(56,189,248,0.26),rgba(54,60,122,0.06)_46%,transparent_72%)]" />
          <div className="absolute h-[335px] w-[335px] sm:h-[420px] sm:w-[420px] rounded-full border border-slate-300/65" />
          <div className="absolute h-[245px] w-[245px] sm:h-[310px] sm:w-[310px] rounded-full border border-slate-300/40" />
          <motion.span
            animate={{ scale: [1, 1.25, 1], opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-6 sm:bottom-5 right-16 sm:right-24 h-3 w-3 rounded-full bg-[#0EA5E9] shadow-[0_0_12px_rgba(14,165,233,0.75)]"
          />
        </div>

        {/* Left Floating Glass Pill */}
        <motion.div
          style={{ x: pillDriftX, y: pillDriftY }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center gap-2 absolute top-[26%] left-1 sm:left-0 z-40 rounded-xl bg-white/95 backdrop-blur-md border border-slate-100 px-3.5 py-2 shadow-[0_10px_28px_rgba(15,23,42,0.10)]"
        >
          <CheckCircle2 className="h-4 w-4 text-[#0EA5E9]" />
          <span className="text-[11px] sm:text-xs font-extrabold text-[#162230] whitespace-nowrap">
            Verified toppers
          </span>
        </motion.div>

        {/* Right Floating Glass Pill */}
        <motion.div
          style={{ x: pillDriftX }}
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
          className="inline-flex items-center gap-2 absolute top-[53%] right-1 sm:right-0 z-40 rounded-xl bg-white/95 backdrop-blur-md border border-slate-100 px-3.5 py-2 shadow-[0_10px_28px_rgba(15,23,42,0.10)]"
        >
          <Trophy className="h-4 w-4 text-[#363C7A]" />
          <span className="text-[11px] sm:text-xs font-extrabold text-[#162230] whitespace-nowrap">
            90% scholarship
          </span>
        </motion.div>

        {/* Bottom-Left Floating Glass Pill */}
        <motion.div
          style={{ x: pillDriftX, y: pillDriftY }}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          className="inline-flex items-center gap-2 absolute bottom-2 left-5 sm:left-14 z-40 rounded-xl bg-white/95 backdrop-blur-md border border-slate-100 px-3.5 py-2 shadow-[0_10px_28px_rgba(15,23,42,0.12)]"
        >
          <GraduationCap className="h-4 w-4 text-[#363C7A]" />
          <span className="text-[11px] sm:text-xs font-extrabold text-[#162230] whitespace-nowrap">
            2500+ top scholars
          </span>
        </motion.div>

        {/* Exact 3-Card Continuous Slide & Hover-Sway Trio */}
        {HERO_TOPPERS.map((topper, idx) => {
          const slot = getSlot(idx);
          const isCenter = slot === "center";
          const isLeft = slot === "left";
          const isRight = slot === "right";

          const baseX = isLeft
            ? isHovered
              ? -116
              : -94
            : isRight
            ? isHovered
              ? 116
              : 94
            : 0;
          const baseY = isCenter ? (isHovered ? -6 : 0) : isHovered ? 6 : 12;
          const baseRotate = isLeft
            ? isHovered
              ? -9.5
              : -7
            : isRight
            ? isHovered
              ? 9.5
              : 7
            : 0;
          const baseScale = isCenter ? (isHovered ? 1.03 : 1) : 0.85;
          const zIndex = isCenter ? 30 : isRight ? 18 : 12;

          return (
            <motion.div
              key={topper.id}
              onClick={() => {
                if (isCenter) {
                  setSelectedTopper(topper);
                } else {
                  setActiveIdx(idx);
                }
              }}
              initial={false}
              animate={{
                x: baseX,
                y: baseY,
                rotate: baseRotate,
                scale: baseScale,
                opacity: isCenter ? 1 : 0.94,
              }}
              whileHover={isCenter ? { scale: 1.04 } : { scale: 0.89, y: 4 }}
              transition={{
                duration: 0.68,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                zIndex,
                rotateX: isCenter ? centerRotateX : 0,
                rotateY: isCenter ? centerRotateY : 0,
                translateX: isCenter
                  ? centerShiftX
                  : isLeft
                  ? leftWingShiftX
                  : rightWingShiftX,
                translateY: isCenter
                  ? centerShiftY
                  : isLeft
                  ? leftWingShiftY
                  : rightWingShiftY,
              }}
              className={`group absolute w-[238px] sm:w-[292px] h-[332px] sm:h-[396px] rounded-[22px] overflow-hidden cursor-pointer ${
                isCenter
                  ? "shadow-[0_32px_64px_-14px_rgba(15,23,42,0.48)]"
                  : "shadow-[0_20px_42px_-14px_rgba(15,23,42,0.34)]"
              }`}
            >
              {/* Full-Bleed Photo */}
              <img
                src={topper.imageUrl}
                alt={topper.name}
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark Editorial Vignette Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#090D16]/95 via-[#090D16]/30 to-black/20" />

              {/* Foreground Content */}
              <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5">
                {/* Minimal Top-Left Tag */}
                <div>
                  <span className="inline-block rounded-full bg-black/55 backdrop-blur-sm px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                    {topper.badge}
                  </span>
                </div>

                {/* Reference-Matched Play Button with Expanding Concentric Ripple Rings + Hollow Outline Triangle */}
                <div className="relative flex items-center justify-center my-auto">
                  {isCenter && (
                    <>
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.75], opacity: [0.55, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                        className="pointer-events-none absolute h-14 w-14 sm:h-16 sm:w-16 rounded-full border border-white/60"
                      />
                      <motion.span
                        aria-hidden="true"
                        animate={{ scale: [1, 1.75], opacity: [0.45, 0] }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          ease: "easeOut",
                          delay: 1.1,
                        }}
                        className="pointer-events-none absolute h-14 w-14 sm:h-16 sm:w-16 rounded-full border border-white/50"
                      />
                    </>
                  )}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                    className="relative z-10 h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-white/20 backdrop-blur-md border border-white/55 flex items-center justify-center text-white shadow-[0_10px_28px_rgba(0,0,0,0.28)] group-hover:bg-white/30 transition"
                  >
                    <Play className="h-5 w-5 sm:h-6 sm:w-6 text-white fill-none stroke-[2] ml-0.5" />
                  </motion.div>
                </div>

                {/* Bottom Centered Quote + Bold Left-Aligned Headline */}
                <div className="space-y-2">
                  <div className="text-center text-xs sm:text-[13px] italic text-white/90 drop-shadow-sm line-clamp-1">
                    {topper.shortLine}
                  </div>
                  <div className="space-y-0.5 text-left">
                    <div className="text-[11px] font-medium text-white/75 line-clamp-1">
                      {topper.highlight}
                    </div>
                    <div className="text-[19px] sm:text-[22px] font-extrabold text-white leading-[1.15] tracking-tight">
                      {topper.name} — {topper.program}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Topper Spotlight Modal */}
      <AnimatePresence>
        {selectedTopper && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTopper(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card bg-white rounded-[28px] max-w-md w-full overflow-hidden shadow-2xl border border-white/60"
            >
              <div className="relative aspect-[16/10] bg-[#162230] flex items-center justify-center overflow-hidden">
                <img
                  src={selectedTopper.imageUrl}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover blur-xl opacity-45 scale-110"
                />
                <img
                  src={selectedTopper.imageUrl}
                  alt={selectedTopper.name}
                  className="relative z-10 max-h-full max-w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => setSelectedTopper(null)}
                  className="absolute top-3 right-3 z-20 h-9 w-9 rounded-full bg-black/55 text-white flex items-center justify-center hover:bg-black/75"
                >
                  <X className="h-4 w-4" />
                </button>
                <span className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1 rounded-full bg-[#FFD447] px-3 py-1 text-[10px] font-extrabold text-[#363C7A]">
                  <Award className="h-3 w-3" /> {selectedTopper.badge}
                </span>
              </div>
              <div className="p-6 space-y-3">
                <div>
                  <div className="text-xs font-extrabold text-[#363C7A]">{selectedTopper.batch}</div>
                  <h3 className="text-xl font-extrabold text-[#162230]">
                    {selectedTopper.name} — {selectedTopper.program}
                  </h3>
                  <div className="text-xs font-semibold text-slate-500 mt-0.5">
                    {selectedTopper.highlight}
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                  “{selectedTopper.quote}”
                </p>
                <div className="flex items-center gap-2.5 pt-1">
                  <Link
                    href="/results"
                    className="flex-1 text-center rounded-xl bg-[#363C7A] py-2.5 text-xs font-extrabold text-white hover:bg-[#242856]"
                  >
                    View All Results & Achievers
                  </Link>
                  <Link
                    href="/register"
                    className="flex-1 text-center rounded-xl bg-[#FFD447] py-2.5 text-xs font-extrabold text-[#363C7A] hover:brightness-95"
                  >
                    Apply for Scholarship
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
