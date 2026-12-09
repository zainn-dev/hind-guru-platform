"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Shuffle, Sparkles } from "lucide-react";
import type { FacultyProfile } from "@hind-guru/types";
import { FacultyIdCard } from "../FacultyIdCard";

/**
 * Faculty directory grid with a "deck shuffle" entrance: when the grid scrolls into view the cards are
 * dealt into one pile, riffle-shuffled twice and then fly out to their own slots. FacultyIdCard itself
 * is untouched — every effect lives on the wrapper around it.
 */

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Wait until the first-visit preloader has gone (it locks scrolling and covers the page). */
async function waitForPreloader() {
  for (let i = 0; i < 80; i++) {
    const pre = document.getElementById("hg-preloader");
    if (!pre || pre.classList.contains("is-exit")) return;
    await sleep(120);
  }
}

function TiltCard({ faculty, interactive }: { faculty: FacultyProfile; interactive: boolean }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const glow = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 18 });
  const sry = useSpring(ry, { stiffness: 220, damping: 18 });
  const sglow = useSpring(glow, { stiffness: 200, damping: 24 });
  const shine = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(255,255,255,0.55), rgba(255,255,255,0) 45%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 10);
    rx.set((0.5 - py) * 8);
    mx.set(px * 100);
    my.set(py * 100);
    glow.set(1);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    glow.set(0);
  };

  return (
    <div className="h-full [perspective:1100px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div className="relative h-full [transform-style:preserve-3d]" style={{ rotateX: srx, rotateY: sry }}>
        {/* soft green halo behind the card on hover */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-[28px] bg-gradient-to-br from-[#2E9E44]/45 via-[#FFD447]/35 to-[#1E7330]/45 blur-md"
          style={{ opacity: sglow }}
        />
        <div className="relative h-full">
          <FacultyIdCard faculty={faculty} />
          {/* light that follows the cursor */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl mix-blend-soft-light"
            style={{ background: shine, opacity: sglow }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export function FacultyShuffleGrid({ faculty }: { faculty: FacultyProfile[] }) {
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const running = useRef(false);
  const played = useRef(false);
  const [busy, setBusy] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  // Phones (one column, very tall grid): no deck shuffle, each card just rises in as it scrolls into view.
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const showAll = useCallback(() => {
    for (const el of cardRefs.current) {
      if (!el) continue;
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.zIndex = "";
    }
  }, []);

  const play = useCallback(async () => {
    const grid = gridRef.current;
    const els = cardRefs.current.filter((el): el is HTMLDivElement => !!el);
    if (!grid || !els.length || running.current) return;
    running.current = true;
    setBusy(true);

    try {
      // Where each card sits now, relative to the grid (transforms cleared first so we measure the slot).
      for (const el of els) el.style.transform = "none";
      const g = grid.getBoundingClientRect();
      const vh = window.innerHeight;
      const deckX = g.width / 2;
      // Put the deck where the visitor is looking: middle of the visible part of the grid.
      const visTop = Math.max(0, -g.top);
      const visBottom = Math.min(g.height, vh - g.top);
      const deckY = Math.min(Math.max((visTop + visBottom) / 2, 240), Math.max(g.height - 240, 240));
      const split = Math.min(150, g.width * 0.22);

      const n = els.length;
      const seeds = els.map((_, i) => {
        const s = Math.sin((i + 1) * 12.9898) * 43758.5453;
        return s - Math.floor(s);
      });
      const offs = els.map((el, i) => {
        const r = el.getBoundingClientRect();
        return {
          x: deckX - (r.left - g.left + r.width / 2),
          y: deckY - (r.top - g.top + r.height / 2) - i * 1.4,
          rot: (seeds[i]! - 0.5) * 12,
        };
      });

      // 1) Deal every card into one pile.
      els.forEach((el, i) => {
        el.style.zIndex = String(10 + i);
        el.style.opacity = "0";
      });
      await Promise.all(
        els.flatMap((el, i) => [
          animate(
            el,
            { x: [offs[i]!.x, offs[i]!.x], y: [offs[i]!.y - 70, offs[i]!.y], rotate: [offs[i]!.rot * 2, offs[i]!.rot], scale: [0.7, 0.86] },
            { duration: 0.42, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] },
          ),
          // appear solid at once (a half-faded card on the pile looks like a ghost); the drop gives the motion
          animate(el, { opacity: [0, 1] }, { duration: 0.03, delay: i * 0.04 }),
        ]),
      );

      // 2) Riffle: split the pile left / right, then merge back with the halves interleaved.
      for (let round = 0; round < 2; round++) {
        await Promise.all(
          els.map((el, i) => {
            const left = (i + round) % 2 === 0;
            return animate(
              el,
              { x: offs[i]!.x + (left ? -split : split), y: offs[i]!.y - 10, rotate: left ? -14 + seeds[i]! * 4 : 14 - seeds[i]! * 4 },
              { duration: 0.26, delay: (left ? i : n - i) * 0.012, ease: "easeOut" },
            );
          }),
        );
        // new stacking order: the halves riffle into each other
        els.forEach((el, i) => (el.style.zIndex = String(10 + ((i * 7 + round * 3) % n))));
        await Promise.all(
          els.map((el, i) =>
            animate(el, { x: offs[i]!.x, y: offs[i]!.y, rotate: (seeds[(i + round + 1) % n]! - 0.5) * 10 }, { duration: 0.24, delay: i * 0.01, ease: "easeIn" }),
          ),
        );
      }
      await sleep(90);

      // 3) Fly every card out to its own place.
      els.forEach((el, i) => (el.style.zIndex = String(10 + n - i)));
      await Promise.all(
        els.map((el, i) =>
          animate(el, { x: 0, y: 0, rotate: 0, scale: 1 }, { type: "spring", stiffness: 115, damping: 15, mass: 0.9, delay: i * 0.07 }),
        ),
      );
    } finally {
      showAll();
      running.current = false;
      setBusy(false);
    }
  }, [showAll]);

  // First play when the grid comes into view (after the preloader).
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (reduce) {
      showAll();
      return;
    }
    if (window.matchMedia("(max-width: 767px)").matches) {
      setCompact(true);
      const els = cardRefs.current.filter((el): el is HTMLDivElement => !!el);
      for (const el of els) el.style.transform = "translateY(28px)";
      const reveal = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            reveal.unobserve(e.target);
            animate(e.target as HTMLElement, { opacity: [0, 1], y: [28, 0] }, { duration: 0.5, ease: [0.22, 1, 0.36, 1] });
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
      );
      els.forEach((el) => reveal.observe(el));
      return () => reveal.disconnect();
    }
    let cancelled = false;
    const io = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((e) => e.isIntersecting) || played.current) return;
        played.current = true;
        io.disconnect();
        await waitForPreloader();
        if (!cancelled) play();
      },
      { threshold: 0.08 },
    );
    io.observe(grid);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [reduce, play, showAll]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-[#01202B]">Academic Faculty Directory ({faculty.length})</h2>
          <span className="text-xs font-semibold text-slate-500">Verified Academic Department Staff Records</span>
        </div>
        {!reduce && !compact && (
          <button
            type="button"
            onClick={() => play()}
            disabled={busy}
            className="group inline-flex items-center gap-2 rounded-full border border-[#BBF7D0] bg-[#ECF8EE] px-4 py-2 text-xs font-extrabold text-[#1E7330] shadow-sm transition hover:border-[#2E9E44] hover:bg-[#2E9E44] hover:text-white disabled:cursor-wait disabled:opacity-70"
          >
            {busy ? <Sparkles className="h-4 w-4 animate-pulse" /> : <Shuffle className="h-4 w-4 transition-transform group-hover:rotate-180" />}
            {busy ? "Shuffling…" : "Shuffle again"}
          </button>
        )}
      </div>

      <div className={`relative ${busy ? "overflow-x-clip" : ""}`}>
        <div ref={gridRef} className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {faculty.map((f, i) => (
            <div
              key={f.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="hg-fs-card relative h-full will-change-transform"
              style={{ opacity: reduce ? 1 : 0 }}
            >
              <TiltCard faculty={f} interactive={finePointer && !busy} />
            </div>
          ))}
        </div>
      </div>
      <noscript>
        <style>{`.hg-fs-card{opacity:1!important}`}</style>
      </noscript>
    </div>
  );
}
