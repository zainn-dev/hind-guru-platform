"use client";

import React, { useEffect, useRef, useState } from "react";
import "./RootTreeLoader.css";

type Props = {
  /** Time for the progress bar to go 0 → 100% (ms). */
  duration?: number;
  /** Pause at 100% before the fade-out starts (ms). */
  holdMs?: number;
  onComplete?: () => void;
  /** Fires when the fade-out starts (e.g. to unlock page scroll). */
  onExitStart?: () => void;
  /** Click / any key jumps straight to the exit. */
  skippable?: boolean;
  /** Line under the logo, e.g. the brand tagline. */
  caption?: React.ReactNode;
  id?: string;
  children?: React.ReactNode;
};

/**
 * Light preloader: a ruled notebook page with the (CSS-animated) logo lockup in the middle,
 * a tagline and a progress bar. Shares its styles with RootTreeLoader (.rtl*), minus the tree.
 */
export function NotebookLoader({ duration = 3600, holdMs = 500, onComplete, onExitStart, skippable = true, caption, id, children }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const sproutRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLDivElement>(null);
  const cbRef = useRef({ onComplete, onExitStart });
  cbRef.current = { onComplete, onExitStart };
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const fill = fillRef.current;
    const sprout = sproutRef.current;
    const pct = pctRef.current;
    if (!root || !fill || !sprout || !pct) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? Math.min(duration, 1200) : duration;
    const timers: number[] = [];
    let exitStarted = false;
    const startExit = () => {
      if (exitStarted) return;
      exitStarted = true;
      setExiting(true);
      cbRef.current.onExitStart?.();
      timers.push(window.setTimeout(() => cbRef.current.onComplete?.(), 800));
    };

    // share the clock with the CSS timeline (it started at first paint, before hydration)
    let t0 = performance.now();
    try {
      const anim = root.querySelector(".rtl-paper")?.getAnimations?.()[0];
      if (anim && anim.currentTime != null) t0 -= Number(anim.currentTime);
    } catch {
      /* older browsers: start now */
    }

    let raf = 0;
    let lastPct = -1;
    let doneAt = -1;
    const frame = (now: number) => {
      const t = now - t0;
      const p = Math.min(100, (t / dur) * 100);
      fill.style.width = `${p}%`;
      sprout.style.left = `${p}%`;
      const pr = Math.floor(p);
      if (pr !== lastPct) {
        lastPct = pr;
        pct.textContent = `${pr}%`;
      }
      if (p >= 100 && doneAt < 0) doneAt = t;
      if (doneAt >= 0 && t - doneAt >= (reduce ? 0 : holdMs)) return startExit();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const skip = () => startExit();
    if (skippable) {
      root.addEventListener("click", skip);
      window.addEventListener("keydown", skip);
    }
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((x) => window.clearTimeout(x));
      root.removeEventListener("click", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [duration, holdMs, skippable]);

  return (
    <div
      ref={rootRef}
      id={id}
      className={`rtl rtl--notebook nbl${exiting ? " rtl--exit is-exit" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="rtl-paper" aria-hidden="true" />
      <div className="nbl-glow" aria-hidden="true" />
      <div className="rtl-scene">
        {children ? <div className="rtl-brand">{children}</div> : null}
        <div className="rtl-ui">
          {caption ? <div className="rtl-caption">{caption}</div> : null}
          <div className="rtl-bar">
            <div ref={fillRef} className="rtl-bar-fill" />
            <span ref={sproutRef} className="rtl-sprout" aria-hidden="true">
              <svg viewBox="0 0 20 22" width="18" height="20">
                <path d="M10 21V10" stroke="#4f8a2f" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M10 12C4 12 2 8 2 4c5 0 8 3 8 8Z" fill="#6fb043" />
                <path d="M10 10c0-5 3-8 8-8 0 5-3 8-8 8Z" fill="#8fcb5e" />
              </svg>
            </span>
          </div>
          <div ref={pctRef} className="rtl-pct">
            0%
          </div>
        </div>
      </div>
    </div>
  );
}
