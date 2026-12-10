"use client";

import React, { useEffect, useState } from "react";
import { PencilGlyph } from "../illustrations/Pencil";
import { RootTreeLoader } from "./RootTreeLoader";

/**
 * BACKUP of the Dec 2026 preloader (plain background, pencil writes "Hind Guru").
 * To bring it back: in app/layout.tsx render <PreloaderClassic /> from "./preloader/PreloaderClassic"
 * instead of <Preloader />.
 *
 * Brand intro shown on every full page load: the RootTreeLoader tree grows, leafs out and sheds
 * in the wind, while a pencil writes "Hind Guru" by its roots. Click / any key skips it.
 * The tree + handwriting are CSS-driven, so they start at first paint, before hydration.
 */

const WORD = "Hind Guru";
const START = 0.5; // s — first letter starts (roots are already growing)
const STAGGER = 0.18; // s — gap between letters
const DRAW = 0.8; // s — time to trace one letter
const DURATION_MS = 3800; // 0 → 100% (tree fully grown)
const FINALE_MS = 1400; // gust blows the leaves away, then a 0.8s fade → ~6s in total

const LETTERS = (() => {
  let n = 0;
  return WORD.split("").map((ch) => {
    if (ch === " ") return { ch, delay: 0 };
    const delay = START + n * STAGGER;
    n += 1;
    return { ch, delay };
  });
})();

export function PreloaderClassic() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <RootTreeLoader
      id="hg-preloader"
      duration={DURATION_MS}
      finaleMs={FINALE_MS}
      caption={
        <p className="hg-pre-tag">
          <span style={{ animationDelay: "1.6s" }}>Learn.</span>
          <span style={{ animationDelay: "1.85s" }}>Practice.</span>
          <span style={{ animationDelay: "2.1s" }}>Achieve.</span>
        </p>
      }
      seed={7}
      onExitStart={() => {
        document.documentElement.style.overflow = "";
      }}
      onComplete={() => setDone(true)}
    >
      <svg className="hg-pre-svg" viewBox="0 0 1000 280" aria-hidden="true">
        <defs>
          <linearGradient id="hg-ink" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#14532D" />
            <stop offset="100%" stopColor="#2E9E44" />
          </linearGradient>
        </defs>

        {/* The handwriting */}
        <text x="110" y="200" textLength="780" lengthAdjust="spacing" className="hg-pre-word" fill="url(#hg-ink)">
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
            ),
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
    </RootTreeLoader>
  );
}
