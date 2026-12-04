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
  ArrowLeft,
  ArrowRight,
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
  gradient: string;
  accentColor: string;
  batch: string;
}

const HERO_TOPPERS: HeroTopperCard[] = [
  {
    id: "topper-fahad",
    badge: "NEET-UG TOPPER",
    name: "Fahad",
    program: "NEET-UG Medical Achiever",
    highlight: "Medical Selection • Okhla Batch",
    quote: HIND_GURU_SITE_DATA.testimonials[0].quote,
    imageUrl: "https://thehindguru.com/images/achievement-cover.jpg",
    gradient: "from-[#1A204C] via-[#27306B] to-[#0B1226]",
    accentColor: "#FFD447",
    batch: "One Year Medical Program",
  },
  {
    id: "topper-abdurehman",
    badge: "STAR ACHIEVER",
    name: "Abdurehman",
    program: "Dream College Selection",
    highlight: "Top Entrance Performer • Delhi",
    quote: HIND_GURU_SITE_DATA.testimonials[1].quote,
    imageUrl: "https://thehindguru.com/images/1.jpg",
    gradient: "from-[#0E244D] via-[#1B3A6E] to-[#081326]",
    accentColor: "#63E6BE",
    batch: "Two Year Target Batch",
  },
  {
    id: "topper-iffat",
    badge: "IIT-JEE & BOARDS",
    name: "Iffat",
    program: "Engineering & Science Star",
    highlight: "95%+ Boards & JEE Qualifier",
    quote: HIND_GURU_SITE_DATA.testimonials[2].quote,
    imageUrl: "https://thehindguru.com/images/2.jpg",
    gradient: "from-[#281E52] via-[#363C7A] to-[#111730]",
    accentColor: "#FFD447",
    batch: "Integrated JEE Classroom",
  },
  {
    id: "topper-maaz",
    badge: "FOUNDATION & CUET",
    name: "Maaz",
    program: "All-India Mock Series Leader",
    highlight: "90% Merit Scholarship Awardee",
    quote: HIND_GURU_SITE_DATA.testimonials[5].quote,
    imageUrl: "https://thehindguru.com/images/about/about.jpg",
    gradient: "from-[#112A46] via-[#1E4470] to-[#091524]",
    accentColor: "#8CE99A",
    batch: "Knowledge Train Program",
  },
];

export function HeroTopperDeck() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedTopper, setSelectedTopper] = useState<HeroTopperCard | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Smooth spring-driven pointer tracking so hover tilts & sways at 60fps without React re-renders
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 170, damping: 18 });
  const smoothY = useSpring(rawY, { stiffness: 170, damping: 18 });

  const centerRotateY = useTransform(smoothX, [-1, 1], [-9, 9]);
  const centerRotateX = useTransform(smoothY, [-1, 1], [7, -7]);
  const centerShiftX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const centerShiftY = useTransform(smoothY, [-1, 1], [-6, 6]);

  const leftWingX = useTransform(smoothX, [-1, 1], [-18, 12]);
  const rightWingX = useTransform(smoothX, [-1, 1], [-12, 18]);
  const badgeDriftX = useTransform(smoothX, [-1, 1], [12, -12]);
  const badgeDriftY = useTransform(smoothY, [-1, 1], [8, -8]);

  useEffect(() => {
    if (isHovered || selectedTopper) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_TOPPERS.length);
    }, 3600);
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

  function goPrev() {
    setActiveIdx((prev) => (prev - 1 + HERO_TOPPERS.length) % HERO_TOPPERS.length);
  }

  function goNext() {
    setActiveIdx((prev) => (prev + 1) % HERO_TOPPERS.length);
  }

  const total = HERO_TOPPERS.length;

  function getSlot(index: number): "center" | "left" | "right" | "back" {
    const diff = (index - activeIdx + total) % total;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    if (diff === total - 1) return "left";
    return "back";
  }

  const activeTopper = HERO_TOPPERS[activeIdx] ?? HERO_TOPPERS[0];

  return (
    <div className="relative w-full max-w-[490px] mx-auto select-none">
      {/* Main interactive stage */}
      <div
        ref={containerRef}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative h-[410px] sm:h-[440px] flex items-center justify-center perspective-[1200px]"
      >
        {/* Concentric orbital radar rings & glowing dot behind cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-[340px] w-[340px] sm:h-[390px] sm:w-[390px] rounded-full border border-[#363C7A]/10 bg-[radial-gradient(circle_at_center,rgba(54,60,122,0.08),transparent_70%)]" />
          <div className="absolute h-[260px] w-[260px] sm:h-[300px] sm:w-[300px] rounded-full border border-dashed border-[#363C7A]/12" />
          <motion.span
            animate={{ scale: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-7 right-14 sm:right-16 h-3 w-3 rounded-full bg-[#2463EB] shadow-[0_0_12px_rgba(36,99,235,0.6)]"
          />
        </div>

        {/* Floating glass badges around deck (like ummahjob reference) */}
        <motion.div
          style={{ x: badgeDriftX, y: badgeDriftY }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:inline-flex items-center gap-2 absolute top-16 left-0 z-40 glass-card rounded-2xl px-3.5 py-2 shadow-[0_12px_28px_rgba(54,60,122,0.14)]"
        >
          <CheckCircle2 className="h-4 w-4 text-[#159B72]" />
          <span className="text-xs font-extrabold text-[#162230]">Verified Toppers</span>
        </motion.div>

        <motion.div
          style={{ x: badgeDriftX }}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          className="hidden sm:inline-flex items-center gap-2 absolute top-1/2 -translate-y-4 right-0 z-40 glass-card rounded-2xl px-3.5 py-2 shadow-[0_12px_28px_rgba(54,60,122,0.14)]"
        >
          <Trophy className="h-4 w-4 text-[#363C7A]" />
          <span className="text-xs font-extrabold text-[#162230]">90% Scholarship</span>
        </motion.div>

        <motion.div
          style={{ x: badgeDriftX, y: badgeDriftY }}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
          className="inline-flex items-center gap-2 absolute bottom-2 left-4 sm:left-10 z-40 glass-card rounded-2xl px-3.5 py-2 shadow-[0_12px_28px_rgba(54,60,122,0.16)]"
        >
          <GraduationCap className="h-4 w-4 text-[#363C7A]" />
          <span className="text-xs font-extrabold text-[#162230]">2500+ Top Scholars</span>
        </motion.div>

        {/* Stacked & Fanned Toppers Card Deck */}
        {HERO_TOPPERS.map((topper, idx) => {
          const slot = getSlot(idx);
          const isCenter = slot === "center";
          const isLeft = slot === "left";
          const isRight = slot === "right";

          const baseX = isLeft ? (isHovered ? -92 : -72) : isRight ? (isHovered ? 92 : 72) : 0;
          const baseY = isCenter ? (isHovered ? -4 : 0) : isHovered ? 8 : 14;
          const baseRotate = isLeft ? (isHovered ? -11 : -7.5) : isRight ? (isHovered ? 11 : 7.5) : 0;
          const baseScale = isCenter ? (isHovered ? 1.02 : 1) : slot === "back" ? 0.78 : 0.88;
          const zIndex = isCenter ? 30 : isRight ? 20 : isLeft ? 15 : 5;
          const opacity = slot === "back" ? 0 : isCenter ? 1 : 0.92;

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
              whileHover={isCenter ? { scale: 1.035 } : { scale: 0.92, y: 4 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 22,
                mass: 0.9,
              }}
              style={{
                zIndex,
                rotateX: isCenter ? centerRotateX : 0,
                rotateY: isCenter ? centerRotateY : 0,
                translateX: isCenter ? centerShiftX : isLeft ? leftWingX : isRight ? rightWingX : 0,
                translateY: isCenter ? centerShiftY : 0,
                pointerEvents: slot === "back" ? "none" : "auto",
              }}
              className={`absolute w-[235px] sm:w-[272px] h-[335px] sm:h-[372px] rounded-[26px] overflow-hidden cursor-pointer border ${
                isCenter
                  ? "border-white/35 shadow-[0_28px_60px_-12px_rgba(22,34,48,0.45)]"
                  : "border-white/20 shadow-[0_20px_40px_-14px_rgba(22,34,48,0.3)]"
              }`}
            >
              {/* Rich Layered Backdrop */}
              <div className={`absolute inset-0 bg-gradient-to-br ${topper.gradient}`} />
              <img
                src={topper.imageUrl}
                alt={topper.name}
                className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-luminosity scale-105 transition-transform duration-700"
              />
              {/* Clean Portrait Spotlight Frame */}
              <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5 bg-gradient-to-b from-black/35 via-transparent to-[#0B1226]/95">
                {/* Top Badges Row */}
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-extrabold tracking-wider text-white">
                    <Sparkles className="h-3 w-3 text-[#FFD447]" />
                    {topper.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFD447] px-2.5 py-0.5 text-[10px] font-extrabold text-[#363C7A] shadow">
                    <Award className="h-3 w-3" /> TOPPER
                  </span>
                </div>

                {/* Center Topper Image Showcase + Play/Spotlight Button */}
                <div className="relative flex flex-col items-center justify-center my-auto">
                  <div className="relative w-full h-36 sm:h-40 rounded-2xl overflow-hidden border border-white/25 bg-[#101828]/60 shadow-inner flex items-center justify-center">
                    <img
                      src={topper.imageUrl}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover blur-lg opacity-45 scale-110"
                    />
                    <img
                      src={topper.imageUrl}
                      alt={topper.name}
                      className="relative z-10 max-h-full max-w-full object-contain drop-shadow-md"
                    />
                    <motion.div
                      animate={isCenter ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute z-20 h-11 w-11 rounded-full bg-white/25 backdrop-blur-md border border-white/50 flex items-center justify-center text-white shadow-lg"
                    >
                      <Play className="h-4 w-4 fill-white ml-0.5" />
                    </motion.div>
                  </div>
                </div>

                {/* Bottom Editorial Typography */}
                <div className="space-y-1.5 text-left">
                  <div
                    className="text-[11px] font-bold tracking-wide"
                    style={{ color: topper.accentColor }}
                  >
                    {topper.highlight}
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                    {topper.name} — {topper.program}
                  </div>
                  <p className="text-[11px] text-white/80 line-clamp-2 leading-relaxed">
                    “{topper.quote}”
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Carousel Controls Bar */}
      <div className="mt-2 flex items-center justify-between gap-3 px-2 sm:px-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous topper"
            className="h-8 w-8 rounded-full glass-card flex items-center justify-center text-[#363C7A] hover:bg-white transition shadow-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <div className="flex items-center gap-1.5 px-1">
            {HERO_TOPPERS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Show ${t.name}`}
                onClick={() => setActiveIdx(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeIdx ? "w-6 bg-[#363C7A]" : "w-2 bg-[#363C7A]/25 hover:bg-[#363C7A]/50"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next topper"
            className="h-8 w-8 rounded-full glass-card flex items-center justify-center text-[#363C7A] hover:bg-white transition shadow-sm"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <Link
          href="/results"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#363C7A] hover:underline"
        >
          <span>{activeTopper.name} & Results</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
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
                <span className="absolute bottom-3 left-3 z-20 rounded-full bg-[#FFD447] px-3 py-1 text-[10px] font-extrabold text-[#363C7A]">
                  {selectedTopper.badge}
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
