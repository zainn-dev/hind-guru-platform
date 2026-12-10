"use client";

import React, { useEffect, useState } from "react";
import { PencilGlyph } from "./illustrations/Pencil";
import { NotebookLoader } from "./preloader/NotebookLoader";

/**
 * Brand intro shown on every full page load, on a ruled notebook page: a pencil writes the logo
 * lockup "THE HIND GURU ®  — ACADEMY —", then the tagline and a progress bar. No tree.
 * Click / any key skips it. Everything is CSS-driven, so it starts at first paint, before hydration.
 *
 * The earlier tree version (plain background, handwritten "Hind Guru") is kept in
 * ./preloader/PreloaderClassic.tsx.
 */

const WORD = "THE HIND GURU";
const START = 0.4; // s — first letter starts (roots are already growing)
const STAGGER = 0.165; // s — gap between letters
const DRAW = 0.6; // s — time to trace one letter
const DURATION_MS = 3600; // 0 → 100% (the logo is written and stamped by ~3.5s)
const HOLD_MS = 500; // pause at 100%, then a 0.8s fade → ~4.9s in total

const LETTERS = (() => {
  let n = 0;
  return WORD.split("").map((ch) => {
    if (ch === " ") return { ch, delay: 0 };
    const delay = START + n * STAGGER;
    n += 1;
    return { ch, delay };
  });
})();

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    // Installed app: the phone already shows a splash screen with the icon, so skip the intro.
    if (root.classList.contains("hg-app")) {
      setDone(true);
      return;
    }
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <NotebookLoader
      id="hg-preloader"
      duration={DURATION_MS}
      holdMs={HOLD_MS}
      caption={
        <p className="hg-pre-tag">
          <span style={{ animationDelay: "1.6s" }}>Learn.</span>
          <span style={{ animationDelay: "1.85s" }}>Practice.</span>
          <span style={{ animationDelay: "2.1s" }}>Achieve.</span>
        </p>
      }
      onExitStart={() => {
        document.documentElement.style.overflow = "";
      }}
      onComplete={() => setDone(true)}
    >
      <div className="hg-logo">
        <div className="hg-logo-inner">
          <svg className="hg-pre-svg" viewBox="0 0 1000 175" aria-hidden="true">
            <defs>
              <linearGradient id="hg-ink" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#14532D" />
                <stop offset="100%" stopColor="#2E9E44" />
              </linearGradient>
              <linearGradient id="hg-sheen" gradientUnits="userSpaceOnUse" x1="-260" y1="0" x2="0" y2="0">
                <stop offset="0%" stopColor="#fff" stopOpacity="0" />
                <stop offset="45%" stopColor="#FFE58A" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#fff" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                <animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="1300 0" begin="2.7s" dur="0.9s" fill="freeze" />
              </linearGradient>
            </defs>

            {/* the logo text, traced letter by letter, then inked */}
            <text x="40" y="150" textLength="880" lengthAdjust="spacingAndGlyphs" className="hg-pre-word" fill="url(#hg-ink)">
              {LETTERS.map((l, i) =>
                l.ch === " " ? (
                  <tspan key={i}> </tspan>
                ) : (
                  <tspan
                    key={i}
                    className="hg-pre-letter"
                    style={{
                      animationDelay: `${l.delay}s, ${l.delay + DRAW * 0.6}s`,
                      animationDuration: `${DRAW}s, 0.45s`,
                    }}
                  >
                    {l.ch}
                  </tspan>
                ),
              )}
            </text>
            {/* gold sheen sweeping over the finished letters */}
            <text x="40" y="150" textLength="880" lengthAdjust="spacingAndGlyphs" className="hg-pre-word hg-logo-sheen" fill="url(#hg-sheen)">
              {WORD}
            </text>
            <text x="934" y="72" className="hg-logo-reg">
              ®
            </text>

            {/* the pencil that writes it */}
            <g className="hg-pre-pencil">
              <g className="hg-pre-pencil-bob">
                <PencilGlyph />
              </g>
            </g>
          </svg>
          <div className="hg-logo-academy">
            <span className="hg-logo-line" aria-hidden="true" />
            <p className="hg-pre-academy">Academy</p>
            <span className="hg-logo-line" aria-hidden="true" />
          </div>
        </div>
      </div>
    </NotebookLoader>
  );
}
