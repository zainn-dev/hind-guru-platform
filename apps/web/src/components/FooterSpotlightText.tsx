"use client";

import { useEffect, useRef } from "react";

/**
 * Footer wordmark with a cursor-follow spotlight: the big brand text is outline-only, and a soft
 * circle that trails the mouse reveals a solid fill inside the letters under it.
 *
 * Two copies of the same text are stacked: the outline underneath, and the filled copy on top
 * masked by `radial-gradient(circle var(--r) at var(--x) var(--y), …)`. JS only updates those
 * three CSS variables (styles: `.hg-spot*` in app/globals.css).
 *
 * Tweak here:
 * - `color`  fill colour revealed by the spotlight (default brand yellow)
 * - `radius` spotlight radius in px once the mouse is inside the footer
 * - `ease`   follow speed per frame (0.08 = smooth lag, 1 = sticks to the cursor)
 * - `grow`   how fast the radius grows per frame when the cursor comes in
 * - `fade`   how fast the fill drains away per frame after the cursor leaves (lower = slower)
 */

type Props = {
  text?: string;
  color?: string;
  radius?: number;
  ease?: number;
  grow?: number;
  fade?: number;
  className?: string;
};

// The text is drawn in a 1000-unit-wide SVG and stretched to exactly that width (textLength),
// so it always spans the footer edge to edge with no horizontal scroll at any screen size.
const VB_W = 1000;
const VB_H = 160;
const BASELINE = 141;

export function FooterSpotlightText({
  text = "HIND GURU",
  color = "#FFD447",
  radius = 250,
  ease = 0.08,
  grow = 0.12,
  fade = 0.02,
  className = "",
}: Props) {
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fill = fillRef.current;
    const area = fill?.closest("footer");
    if (!fill || !area) return;
    // Touch screens get the static filled text from CSS (@media (hover: none)).
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let x = 0;
    let y = 0;
    let r = 0;
    let tx = 0;
    let ty = 0;
    let tr = 0;
    let clientX = 0;
    let clientY = 0;
    let inside = false;
    let raf = 0;

    const apply = () => {
      fill.style.setProperty("--x", `${x.toFixed(1)}px`);
      fill.style.setProperty("--y", `${y.toFixed(1)}px`);
      fill.style.setProperty("--r", `${Math.max(0, r).toFixed(1)}px`);
    };

    /** Cursor position relative to the text layer (re-read every time, so scroll/resize stay correct). */
    const retarget = () => {
      const rect = fill.getBoundingClientRect();
      tx = clientX - rect.left;
      ty = clientY - rect.top;
    };

    const tick = () => {
      const instant = reduced.matches;
      const k = instant ? 1 : ease;
      const g = instant ? 1 : inside ? grow : fade;
      x += (tx - x) * k;
      y += (ty - y) * k;
      r += (tr - r) * g;
      if (!inside && r < 0.5) r = 0;
      apply();
      const settled = Math.abs(tx - x) < 0.2 && Math.abs(ty - y) < 0.2 && Math.abs(tr - r) < 0.3;
      if (settled && !inside) r = 0;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const run = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      clientX = e.clientX;
      clientY = e.clientY;
      retarget();
      if (!inside) {
        inside = true;
        // start the circle where the cursor came in, then let it grow from 0
        if (r < 1) {
          x = tx;
          y = ty;
        }
        tr = radius;
      }
      run();
    };
    const onLeave = () => {
      inside = false;
      tr = 0;
      run();
    };
    const onReflow = () => {
      if (!inside) return;
      retarget();
      run();
    };

    area.addEventListener("pointermove", onMove, { passive: true });
    area.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onReflow, { passive: true });
    window.addEventListener("resize", onReflow);
    return () => {
      cancelAnimationFrame(raf);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onReflow);
      window.removeEventListener("resize", onReflow);
    };
  }, [radius, ease, grow, fade]);

  const word = (
    <text x={VB_W / 2} y={BASELINE} textAnchor="middle" textLength={VB_W - 8} lengthAdjust="spacingAndGlyphs" className="hg-spot-text">
      {text}
    </text>
  );

  return (
    <div className={`hg-spot ${className}`}>
      {/* outline layer (the one assistive tech reads) */}
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="hg-spot-outline" role="img" aria-label={text}>
        {word}
      </svg>
      {/* always-on "written by pencil" loop: the letters are traced left to right, filled, then fade and start over */}
      <div className="hg-write" aria-hidden="true" style={{ color }}>
        <svg viewBox={`0 0 ${VB_W} ${VB_H}`}>{word}</svg>
        <span className="hg-pencil">
          <span className="hg-pencil-tip">
            <svg viewBox="0 0 64 64">
              <g transform="rotate(45 32 32)">
                <rect x="24" y="2" width="16" height="9" rx="3" fill="#F28B9B" />
                <rect x="24" y="10" width="16" height="5" fill="#C9D1D6" />
                <rect x="24" y="15" width="16" height="31" fill="#FFD447" />
                <rect x="29.5" y="15" width="5" height="31" fill="#F2B705" />
                <path d="M24 46 L40 46 L32 62 Z" fill="#F5D7A8" />
                <path d="M29.2 55.6 L34.8 55.6 L32 62 Z" fill="#22303A" />
              </g>
            </svg>
          </span>
        </span>
      </div>
      {/* filled layer, revealed only inside the spotlight */}
      <div ref={fillRef} className="hg-spot-fill" aria-hidden="true" style={{ color }}>
        <svg viewBox={`0 0 ${VB_W} ${VB_H}`}>{word}</svg>
      </div>
    </div>
  );
}
