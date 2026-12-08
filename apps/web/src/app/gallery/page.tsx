"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { PageHero } from "../../components/PageHero";

type Category = "Campus & People" | "Batches & Events" | "Programmes";

type Photo = {
  id: string;
  title: string;
  caption: string;
  category: Category;
  src: string;
  /** width / height of the source image — drives the justified layout so nothing is cropped. */
  ratio: number;
};

const IMG = "https://thehindguru.com/images";

const PHOTOS: Photo[] = [
  {
    id: "founder",
    title: "Founder & Managing Director",
    caption: `${HIND_GURU_SITE_DATA.brand.director} — “Padho, aage badho.”`,
    category: "Campus & People",
    src: `${IMG}/about/about.jpg`,
    ratio: 570 / 430,
  },
  {
    id: "hamdard-batch",
    title: "Hamdard Batch — NEET Repeaters 2027",
    caption: "Toppers Haseen (620), Faizalam (571), Fahad (706) and Tahir (JEE Adv. AIR 334).",
    category: "Batches & Events",
    src: `${IMG}/1.jpg`,
    ratio: 1920 / 601,
  },
  {
    id: "achievers",
    title: "Our Medical Achievers",
    caption: "Hind Guru alumni now studying at medical colleges across India.",
    category: "Campus & People",
    src: `${IMG}/achievement-cover.jpg`,
    ratio: 801 / 401,
  },
  {
    id: "neet",
    title: "NEET-UG Medical",
    caption: "Four-year, two-year, one-year and crash courses for medical aspirants.",
    category: "Programmes",
    src: `${IMG}/neet.jpg`,
    ratio: 350 / 301,
  },
  {
    id: "residential",
    title: "Free Residential Coaching — AIR-1 Batch",
    caption: "20 seats (10 girls, 10 boys) for NEET 2027, selected on merit.",
    category: "Batches & Events",
    src: `${IMG}/2.jpg`,
    ratio: 1920 / 600,
  },
  {
    id: "iit-jee",
    title: "IIT-JEE Engineering",
    caption: "Physics, Chemistry & Mathematics for JEE Mains and Advanced.",
    category: "Programmes",
    src: `${IMG}/iit-jee.jpg`,
    ratio: 351 / 302,
  },
  {
    id: "foundation",
    title: "Foundation — Class 9th & 10th",
    caption: "Boards, Olympiads, NTSE and AMU / JMI entrance preparation.",
    category: "Programmes",
    src: `${IMG}/9th-10th.jpg`,
    ratio: 351 / 302,
  },
  {
    id: "campus",
    title: "Coaching Campus & School Integrated Program",
    caption: "Residential campus with separate wings for girls & boys, library and sports area.",
    category: "Campus & People",
    src: `${IMG}/5.jpg`,
    ratio: 1920 / 601,
  },
  {
    id: "amu-jamia",
    title: "AMU / Jamia 9th & 11th Entrance 2027",
    caption: "Complete session with live & recorded classes, PYQs and DPPs.",
    category: "Batches & Events",
    src: `${IMG}/3.jpg`,
    ratio: 1920 / 601,
  },
  {
    id: "cuet-clat",
    title: "CUET & CLAT",
    caption: "Central universities and the 22 National Law Universities.",
    category: "Programmes",
    src: `${IMG}/cuet-clat.jpg`,
    ratio: 351 / 302,
  },
  {
    id: "upsc",
    title: "UPSC — IAS / PCS",
    caption: "GS + CSAT integrated civil services mentorship.",
    category: "Programmes",
    src: `${IMG}/upsc.jpg`,
    ratio: 351 / 302,
  },
  {
    id: "olympiad",
    title: "Hind Inter-School Maths Olympiad",
    caption: "For Class 8th, 9th & 10th — cash prizes for the top three ranks.",
    category: "Batches & Events",
    src: `${IMG}/4.jpg`,
    ratio: 1920 / 601,
  },
];

const FILTERS: Array<"All" | Category> = ["All", "Campus & People", "Batches & Events", "Programmes"];

export default function PhotoGalleryPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);

  const visible = useMemo(() => (filter === "All" ? PHOTOS : PHOTOS.filter((p) => p.category === filter)), [filter]);
  const count = (f: (typeof FILTERS)[number]) => (f === "All" ? PHOTOS.length : PHOTOS.filter((p) => p.category === f).length);

  const go = useCallback(
    (step: number) => {
      setDir(step);
      setOpen((i) => (i === null ? i : (i + step + visible.length) % visible.length));
    },
    [visible.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  const active = open !== null ? visible[open] : undefined;

  return (
    <>
      <PageHero
        crumb="Gallery"
        eyebrow="Gallery"
        title="Life at The Hind Guru Academy"
        description="Our campuses, the people who teach here, the batches we run and the students who made it."
      />

      {/* Category tabs — sticky under the header */}
      <div className="sticky top-24 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="container-page flex items-center justify-between gap-6">
          <div className="flex gap-6 sm:gap-8 overflow-x-auto no-scrollbar" role="tablist" aria-label="Gallery categories">
            {FILTERS.map((f) => {
              const isActive = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(f)}
                  className={`relative shrink-0 py-4 text-sm font-semibold transition ${
                    isActive ? "text-[#01202B]" : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {f}
                  <span className={`ml-1.5 text-[12px] font-medium ${isActive ? "text-[#2E9E44]" : "text-slate-400"}`}>{count(f)}</span>
                  {isActive && (
                    <motion.span layoutId="gallery-tab" className="absolute inset-x-0 -bottom-px h-[2px] bg-[#01202B]" />
                  )}
                </button>
              );
            })}
          </div>
          <span className="hidden md:block shrink-0 text-[13px] text-slate-400">Click any photo to view full size</span>
        </div>
      </div>

      {/* Justified rows: every image keeps its own aspect ratio, rows fill the width */}
      <section className="container-page py-8 sm:py-12">
        <motion.ul layout className="flex flex-wrap gap-2 sm:gap-3 [--row-h:170px] sm:[--row-h:200px] lg:[--row-h:250px]">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                style={{ flexGrow: p.ratio * 100, flexBasis: `calc(${p.ratio} * var(--row-h))` }}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => {
                    setDir(0);
                    setOpen(i);
                  }}
                  aria-label={`Open ${p.title}`}
                  className="group block w-full overflow-hidden rounded-xl bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E9E44] focus-visible:ring-offset-2"
                >
                  <span className="block" style={{ paddingBottom: `${100 / p.ratio}%` }} />
                  <img
                    src={p.src}
                    alt={p.title}
                    loading={i < 4 ? "eager" : "lazy"}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition duration-300 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left text-white opacity-0 translate-y-1 transition duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <span>
                      <span className="block text-[11px] font-medium uppercase tracking-[0.1em] text-white/70">{p.category}</span>
                      <span className="mt-0.5 block text-sm font-semibold leading-snug">{p.title}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
          {/* keeps the last row from stretching */}
          <li aria-hidden="true" className="h-0" style={{ flexGrow: 10000 }} />
        </motion.ul>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {active && open !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            className="fixed inset-0 z-[90] flex flex-col bg-[#0A0D0B] text-white"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
              <span className="text-[13px] tabular-nums text-white/60">
                {open + 1} <span className="text-white/30">/</span> {visible.length}
              </span>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-20" onClick={() => setOpen(null)}>
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.img
                  key={active.id}
                  src={active.src}
                  alt={active.title}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -60 }}
                  transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={onDragEnd}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-full max-w-full select-none rounded-lg object-contain shadow-2xl"
                  style={{ maxHeight: "calc(100vh - 220px)" }}
                  draggable={false}
                />
              </AnimatePresence>

              {visible.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      go(-1);
                    }}
                    aria-label="Previous photo"
                    className="absolute left-2 sm:left-5 hidden sm:flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      go(1);
                    }}
                    aria-label="Next photo"
                    className="absolute right-2 sm:right-5 hidden sm:flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption + thumbnails */}
            <div className="px-4 pb-4 pt-4 sm:px-6 sm:pb-6">
              <div className="mx-auto max-w-3xl text-center">
                <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#7FD18F]">{active.category}</div>
                <div className="mt-1 text-base sm:text-lg font-semibold">{active.title}</div>
                <p className="mt-0.5 text-[13px] text-white/60">{active.caption}</p>
              </div>
              <div className="mt-4 overflow-x-auto no-scrollbar">
                <div className="mx-auto flex w-max gap-2 p-0.5">
                {visible.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setDir(i > open ? 1 : -1);
                      setOpen(i);
                    }}
                    aria-label={`Show ${p.title}`}
                    className={`relative h-11 shrink-0 overflow-hidden rounded-md transition ${
                      i === open ? "opacity-100 ring-2 ring-white" : "opacity-40 hover:opacity-80"
                    }`}
                    style={{ width: `${Math.min(p.ratio, 2.2) * 44}px` }}
                  >
                    <img src={p.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </button>
                ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
