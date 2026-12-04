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
  Sparkles,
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
  quote: string;
  imageUrl: string;
  batch: string;
}

const HERO_TOPPERS: HeroTopperCard[] = [
  {
    id: "topper-fahad",
    badge: "NEET-UG",
    name: "Fahad",
    program: "NEET Medical Achiever",
    highlight: "Okhla Batch • Top Medical Ranker",
    quote: HIND_GURU_SITE_DATA.testimonials[0].quote,
    imageUrl: "https://thehindguru.com/images/achievement-cover.jpg",
    batch: "One Year Medical Program",
  },
  {
    id: "topper-abdurehman",
    badge: "STAR TOPPER",
    name: "Abdurehman",
    program: "Preferred College Admit",
    highlight: "Target Entrance Achiever",
    quote: HIND_GURU_SITE_DATA.testimonials[1].quote,
    imageUrl: "https://thehindguru.com/images/about/about.jpg",
    batch: "Two Year Classroom Batch",
  },
  {
    id: "topper-iffat",
    badge: "IIT-JEE",
    name: "Iffat",
    program: "JEE & Boards Topper",
    highlight: "Engineering & Science Merit",
    quote: HIND_GURU_SITE_DATA.testimonials[2].quote,
    imageUrl: "https://thehindguru.com/images/3.jpg",
    batch: "Integrated JEE Classroom",
  },
  {
    id: "topper-maaz",
    badge: "SCHOLAR",
    name: "Maaz",
    program: "Mock Series Topper",
    highlight: "Up to 90% Merit Scholarship",
    quote: HIND_GURU_SITE_DATA.testimonials[5].quote,
    imageUrl: "https://thehindguru.com/images/5.jpg",
    batch: "Knowledge Train Program",
  },
];

export function HeroTopperDeck() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedTopper, setSelectedTopper] = useState<HeroTopperCard | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Smooth spring-driven pointer tracking for playful 60fps hover sway ("idhar-udhar hilna")
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 160, damping: 16 });
  const smoothY = useSpring(rawY, { stiffness: 160, damping: 16 });

  const centerRotateY = useTransform(smoothX, [-1, 1], [-10, 10]);
  const centerRotateX = useTransform(smoothY, [-1, 1], [8, -8]);
  const centerShiftX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const centerShiftY = useTransform(smoothY, [-1, 1], [-7, 7]);

  const leftWingShiftX = useTransform(smoothX, [-1, 1], [-22, 10]);
  const leftWingShiftY = useTransform(smoothY, [-1, 1], [8, -8]);
  const rightWingShiftX = useTransform(smoothX, [-1, 1], [-10, 22]);
  const rightWingShiftY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const pillDriftX = useTransform(smoothX, [-1, 1], [10, -10]);
  const pillDriftY = useTransform(smoothY, [-1, 1], [6, -6]);

  useEffect(() => {
    if (isHovered || selectedTopper) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_TOPPERS.length);
    }, 3500);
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

  function getSlot(index: number): "center" | "left" | "right" | "back" {
    const diff = (index - activeIdx + total) % total;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    if (diff === total - 1) return "left";
    return "back";
  }

  return (
    <div className="relative w-full max-w-[480px] mx-auto select-none">
      {/* Main interactive stage */}
      <div
        ref={containerRef}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative h-[370px] sm:h-[410px] flex items-center justify-center perspective-[1200px]"
      >
        {/* Reference-matched luminous sky/indigo radial aura + concentric orbit rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-[360px] w-[360px] sm:h-[420px] sm:w-[420px] rounded-full bg-[radial-gradient(circle_at_60%_40%,rgba(56,189,248,0.22),rgba(54,60,122,0.08)_48%,transparent_72%)]" />
          <div className="absolute h-[320px] w-[320px] sm:h-[368px] sm:w-[368px] rounded-full border border-[#363C7A]/10" />
          <div className="absolute h-[230px] w-[230px] sm:h-[268px] sm:w-[268px] rounded-full border border-[#363C7A]/10" />
          <motion.span
            animate={{ scale: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-6 right-16 sm:right-20 h-3 w-3 rounded-full bg-[#0EA5E9] shadow-[0_0_12px_rgba(14,165,233,0.7)]"
          />
        </div>

        {/* Top-Left Floating Glass Pill */}
        <motion.div
          style={{ x: pillDriftX, y: pillDriftY }}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center gap-2 absolute top-[28%] left-1 sm:left-0 z-40 rounded-2xl bg-white/90 backdrop-blur-md border border-white px-3.5 py-2 shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
        >
          <CheckCircle2 className="h-4 w-4 text-[#0EA5E9]" />
          <span className="text-[11px] sm:text-xs font-extrabold text-[#162230] whitespace-nowrap">
            Verified toppers
          </span>
        </motion.div>

        {/* Middle-Right Floating Glass Pill */}
        <motion.div
          style={{ x: pillDriftX }}
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="inline-flex items-center gap-2 absolute top-[56%] right-1 sm:right-0 z-40 rounded-2xl bg-white/90 backdrop-blur-md border border-white px-3.5 py-2 shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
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
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="inline-flex items-center gap-2 absolute bottom-2 left-8 sm:left-14 z-40 rounded-2xl bg-white/92 backdrop-blur-md border border-white px-3.5 py-2 shadow-[0_12px_28px_rgba(15,23,42,0.14)]"
        >
          <GraduationCap className="h-4 w-4 text-[#363C7A]" />
          <span className="text-[11px] sm:text-xs font-extrabold text-[#162230] whitespace-nowrap">
            2500+ top scholars
          </span>
        </motion.div>

        {/* 3-Card Fanned Interactive Full-Bleed Toppers Stack */}
        {HERO_TOPPERS.map((topper, idx) => {
          const slot = getSlot(idx);
          const isCenter = slot === "center";
          const isLeft = slot === "left";
          const isRight = slot === "right";

          const baseX = isLeft ? (isHovered ? -90 : -72) : isRight ? (isHovered ? 90 : 72) : 0;
          const baseY = isCenter ? (isHovered ? -4 : 0) : isHovered ? 8 : 12;
          const baseRotate = isLeft ? (isHovered ? -11 : -7.5) : isRight ? (isHovered ? 11 : 7.5) : 0;
          const baseScale = isCenter ? (isHovered ? 1.03 : 1) : slot === "back" ? 0.78 : 0.87;
          const zIndex = isCenter ? 30 : isRight ? 20 : isLeft ? 15 : 5;
          const opacity = slot === "back" ? 0 : isCenter ? 1 : 0.94;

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
                opacity,
              }}
              whileHover={isCenter ? { scale: 1.04 } : { scale: 0.91, y: 4 }}
              transition={{
                type: "spring",
                stiffness: 230,
                damping: 20,
                mass: 0.85,
              }}
              style={{
                zIndex,
                rotateX: isCenter ? centerRotateX : 0,
                rotateY: isCenter ? centerRotateY : 0,
                translateX: isCenter
                  ? centerShiftX
                  : isLeft
                  ? leftWingShiftX
                  : isRight
                  ? rightWingShiftX
                  : 0,
                translateY: isCenter
                  ? centerShiftY
                  : isLeft
                  ? leftWingShiftY
                  : isRight
                  ? rightWingShiftY
                  : 0,
                pointerEvents: slot === "back" ? "none" : "auto",
              }}
              className={`group absolute w-[212px] sm:w-[244px] h-[296px] sm:h-[334px] rounded-[24px] overflow-hidden cursor-pointer border ${
                isCenter
                  ? "border-white/30 shadow-[0_28px_56px_-12px_rgba(15,23,42,0.48)]"
                  : "border-white/20 shadow-[0_18px_38px_-14px_rgba(15,23,42,0.34)]"
              }`}
            >
              {/* Full-Bleed Vibrant Photo */}
              <img
                src={topper.imageUrl}
                alt={topper.name}
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              {/* Clean Cinematic Dark Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#090E1A]/95 via-[#090E1A]/35 to-black/25" />

              {/* Foreground Editorial Overlay */}
              <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5">
                {/* Single Clean Top-Left Tag */}
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                    <Sparkles className="h-2.5 w-2.5 text-[#FFD447]" />
                    {topper.badge}
                  </span>
                </div>

                {/* Centered Frosted Play Spotlight Trigger */}
                <div className="flex items-center justify-center my-auto">
                  <motion.div
                    animate={isCenter ? { scale: [1, 1.07, 1] } : { scale: 1 }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-md border border-white/45 flex items-center justify-center text-white shadow-[0_8px_24px_rgba(0,0,0,0.3)] group-hover:bg-white/30 transition"
                  >
                    <Play className="h-4 w-4 fill-white ml-0.5" />
                  </motion.div>
                </div>

                {/* Clean Bottom Headline Stack */}
                <div className="space-y-0.5 text-left">
                  <div className="text-[11px] font-medium text-white/75 line-clamp-1">
                    {topper.highlight}
                  </div>
                  <div className="text-lg sm:text-[21px] font-extrabold text-white leading-tight tracking-tight">
                    {topper.name} — {topper.program}
                  </div>
                  <div className="text-[11px] font-semibold text-[#FFD447] pt-0.5">
                    {topper.batch}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Subtle Minimal Slide Dots Below (Clean & Uncluttered) */}
      <div className="mt-1 flex items-center justify-center gap-1.5">
        {HERO_TOPPERS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            aria-label={`Show ${t.name}`}
            onClick={() => setActiveIdx(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === activeIdx
                ? "w-6 bg-[#363C7A]"
                : "w-1.5 bg-[#363C7A]/25 hover:bg-[#363C7A]/50"
            }`}
          />
        ))}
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
