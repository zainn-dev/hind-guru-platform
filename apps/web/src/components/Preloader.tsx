"use client";

import React, { useEffect, useState } from "react";
import { PencilGlyph } from "./illustrations/Pencil";
import { PreloaderTree } from "./illustrations/PreloaderTree";

/**
 * Brand intro shown on every full page load.
 * The whole timeline is pure CSS (see `.hg-pre*` in globals.css) so it starts at first paint,
 * even before React hydrates. JS only decides when to slide the curtain away.
 */

const WORD = "Hind Guru";
const START = 0.3; // s — first letter starts
const STAGGER = 0.18; // s — gap between letters
const DRAW = 0.8; // s — time to trace one letter

const LETTERS = (() => {
  let n = 0;
  return WORD.split("").map((ch) => {
    if (ch === " ") return { ch, delay: 0 };
    const delay = START + n * STAGGER;
    n += 1;
    return { ch, delay };
  });
})();

const MIN_VISIBLE_MS = 4300; // full write + tagline + the tree growing and dropping its first leaves
const MAX_WAIT_MS = 6000; // never block the site longer than this

export function Preloader() {
  const [phase, setPhase] = useState<"show" | "exit" | "done">("show");

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minMs = reduce ? 600 : MIN_VISIBLE_MS;
    const timers: number[] = [];
    let finished = false;

    root.style.overflow = "hidden";

    const exit = () => {
      if (finished) return;
      finished = true;
      setPhase("exit");
      root.style.overflow = "";
      timers.push(window.setTimeout(() => setPhase("done"), 900));
    };

    // Measure from when the CSS timeline actually started (first paint of the preloader),
    // not from navigation start — a slow server response would otherwise cut the animation short.
    const timelineNow = () => Number(document.timeline?.currentTime ?? performance.now());
    let startedAt = timelineNow();
    try {
      const bar = document.querySelector<HTMLElement>(".hg-pre-bar span");
      const anim = bar?.getAnimations?.()[0];
      if (anim && anim.startTime !== null) startedAt = Number(anim.startTime);
    } catch {
      /* older browsers: fall back to "now" */
    }
    const remaining = (ms: number) => Math.max(0, startedAt + ms - timelineNow());

    const exitWhenReady = () => {
      timers.push(window.setTimeout(exit, remaining(minMs)));
    };

    if (document.readyState === "complete") {
      exitWhenReady();
    } else {
      window.addEventListener("load", exitWhenReady, { once: true });
      timers.push(window.setTimeout(exit, remaining(Math.max(minMs, MAX_WAIT_MS))));
    }

    const skip = () => exit();
    window.addEventListener("keydown", skip, { once: true });

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("load", exitWhenReady);
      window.removeEventListener("keydown", skip);
      root.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      id="hg-preloader"
      className={`hg-pre${phase === "exit" ? " is-exit" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading The Hind Guru Academy"
      onClick={() => {
        if (phase === "show") {
          setPhase("exit");
          document.documentElement.style.overflow = "";
          window.setTimeout(() => setPhase("done"), 900);
        }
      }}
    >
      <PreloaderTree />
      <div className="hg-pre-inner">
        <p className="hg-pre-eyebrow">Welcome to</p>

        <svg className="hg-pre-svg" viewBox="0 0 1000 280" aria-hidden="true">
          <defs>
            <linearGradient id="hg-ink" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#14532D" />
              <stop offset="100%" stopColor="#2E9E44" />
            </linearGradient>
          </defs>

          {/* The handwriting */}
          <text
            x="110"
            y="200"
            textLength="780"
            lengthAdjust="spacing"
            className="hg-pre-word"
            fill="url(#hg-ink)"
          >
            {LETTERS.map((l, i) =>
              l.ch === " " ? (
                <tspan key={i}> </tspan>
              ) : (
                <tspan
                  key={i}
                  className="hg-pre-letter"
                  style={{
                    animationDelay: `${l.delay}s, ${l.delay + DRAW * 0.6}s`,
                    animationDuration: `${DRAW}s, 0.5s`,
                  }}
                >
                  {l.ch}
                </tspan>
              )
            )}
          </text>

          {/* Highlighter swoosh under the word */}
          <path className="hg-pre-underline" d="M118 238 C 330 258, 620 214, 888 242" />

          {/* The pencil: outer = travel across the word, middle = up/down writing motion */}
          <g className="hg-pre-pencil">
            <g className="hg-pre-pencil-bob">
              <PencilGlyph />
            </g>
          </g>
        </svg>

        <p className="hg-pre-academy">Academy</p>

        <p className="hg-pre-tag">
          <span style={{ animationDelay: "2.6s" }}>Learn.</span>
          <span style={{ animationDelay: "2.8s" }}>Practice.</span>
          <span style={{ animationDelay: "3s" }}>Achieve.</span>
        </p>

        <div className="hg-pre-bar" aria-hidden="true">
          <span />
        </div>
        <p className="hg-pre-hint">Preparing your classroom…</p>
      </div>
    </div>
  );
}
