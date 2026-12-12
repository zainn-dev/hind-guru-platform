"use client";

import { useEffect, useRef, useState } from "react";
import { Caveat } from "next/font/google";

/**
 * Footer wordmark that is "written by a pencil" in a loop:
 * the pencil writes the letters one after another, lifting between them, then draws an
 * underline swoosh. The text holds for a moment, fades out, and the loop starts again.
 *
 * How it works: the word is set in a handwriting font (Caveat). Each letter gets a clip
 * rect that grows left to right while the pencil tip travels across that letter with a
 * small up/down stroke motion. The underline is a single path drawn with stroke-dashoffset,
 * and the pencil follows it with getPointAtLength. A light SVG filter gives the ink a
 * grainy pencil texture. The loop only runs while the footer is on screen.
 */

const hand = Caveat({ subsets: ["latin"], weight: ["700"], display: "swap" });

const FS = 200; // font size in SVG units
const BASE = 200; // baseline y

// timeline (seconds)
const WRITE = 4.4; // total time spent writing letters
const LIFT = 0.13; // pencil lift between letters
const SPACE = 0.3; // pause for a space
const LINE = 0.85; // underline
const HOLD = 2.1;
const FADE = 0.7;
const BLANK = 0.5;

/** ghost = a space: no pencil stroke, but it is revealed together with the letter before it,
 *  because handwriting glyphs (the stem of "d") lean into the following space. */
type Seg = { x: number; w: number; t0: number; t1: number; ghost?: boolean };
type Layout = {
  vb: string;
  segs: Seg[];
  top: number;
  height: number;
  line: string;
  lineStart: number;
  lineEnd: number;
  period: number;
};

const ease = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function FooterHandwriting({ text = "Hind Guru", color = "#FFD447" }: { text?: string; color?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const pencilRef = useRef<SVGGElement>(null);
  const inkRef = useRef<SVGGElement>(null);
  const rectRefs = useRef<(SVGRectElement | null)[]>([]);
  const [layout, setLayout] = useState<Layout | null>(null);

  // 1) measure the letters once the handwriting font is ready
  useEffect(() => {
    let cancelled = false;
    const measure = () => {
      const el = textRef.current;
      if (!el || cancelled) return;
      const box = el.getBBox();
      const n = el.getNumberOfChars();
      const starts: number[] = [];
      for (let i = 0; i < n; i++) starts.push(el.getStartPositionOfChar(i).x);
      const right = box.x + box.width + 6;
      const widths = starts.map((s, i) => (i < n - 1 ? starts[i + 1] : right) - s);
      const chars = Array.from(text);
      const inkTotal = widths.reduce((a, w, i) => a + (chars[i] === " " ? 0 : w), 0);

      let t = 0.35;
      const segsSoFar: Seg[] = [];
      const segs: Seg[] = widths.map((w, i) => {
        const x = i === 0 ? Math.min(starts[0], box.x) - 6 : starts[i];
        const width = i === 0 ? w + (starts[0] - x) : w;
        if (chars[i] === " ") {
          const prev = segsSoFar[segsSoFar.length - 1];
          const s = { x, w: width, t0: prev?.t0 ?? t, t1: prev?.t1 ?? t, ghost: true };
          t += SPACE;
          segsSoFar.push(s);
          return s;
        }
        const d = (w / inkTotal) * WRITE;
        const s = { x, w: width, t0: t, t1: t + d };
        t += d + LIFT;
        segsSoFar.push(s);
        return s;
      });

      const x0 = box.x + box.width * 0.04;
      const x1 = box.x + box.width * 0.99;
      const y0 = BASE + FS * 0.2;
      const line = `M ${x0} ${y0 + 4} C ${x0 + (x1 - x0) * 0.3} ${y0 + 16}, ${x0 + (x1 - x0) * 0.7} ${y0 - 2}, ${x1} ${y0 - 18}`;
      const lineStart = t + 0.1;
      const lineEnd = lineStart + LINE;
      const period = lineEnd + HOLD + FADE + BLANK;

      const pad = 30;
      // crop tight to the ink (Caveat's em box has a lot of empty room above the letters),
      // so the section is shorter while the letters stay the same size; the pencil overflows.
      const vbTop = BASE - FS * 0.78;
      const vbBottom = y0 + 18;
      setLayout({
        vb: `${box.x - pad} ${vbTop} ${box.width + pad * 2} ${vbBottom - vbTop}`,
        segs,
        top: BASE - FS * 0.62,
        height: FS * 0.6,
        line,
        lineStart,
        lineEnd,
        period,
      });
    };
    (document.fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(measure));
    return () => {
      cancelled = true;
    };
  }, [text]);

  // 2) run the loop while visible
  useEffect(() => {
    if (!layout) return;
    const svg = svgRef.current;
    const pencil = pencilRef.current;
    const ink = inkRef.current;
    const line = lineRef.current;
    if (!svg || !pencil || !ink || !line) return;

    const len = line.getTotalLength();
    line.style.strokeDasharray = `${len}`;
    const { segs, lineStart, lineEnd, period, top, height } = layout;
    const lastInk = [...segs].reverse().find((s) => !s.ghost)!;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setRects = (fn: (s: Seg) => number) =>
      segs.forEach((s, i) => rectRefs.current[i]?.setAttribute("width", `${Math.max(0, fn(s))}`));

    if (reduced) {
      setRects((s) => s.w);
      line.style.strokeDashoffset = "0";
      pencil.style.opacity = "0";
      ink.style.opacity = "1";
      return;
    }

    const placePencil = (x: number, y: number, opacity: number) => {
      pencil.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      pencil.style.opacity = `${opacity}`;
    };

    let raf = 0;
    let visible = false;
    let last = 0;
    let t = 0;

    const frame = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      t = (t + dt) % period;

      // letters
      setRects((s) => s.w * ease(clamp01((t - s.t0) / (s.t1 - s.t0))));

      // underline
      const lp = ease(clamp01((t - lineStart) / (lineEnd - lineStart)));
      line.style.strokeDashoffset = `${len * (1 - lp)}`;

      // ink fade out at the end of the loop
      const fadeAt = lineEnd + HOLD;
      ink.style.opacity = `${1 - clamp01((t - fadeAt) / FADE)}`;

      // pencil position
      const active = segs.find((s) => !s.ghost && t >= s.t0 && t <= s.t1);
      if (t < segs[0].t0) {
        const p = t / segs[0].t0;
        placePencil(segs[0].x - 30 + 30 * p, top - 40 + 40 * p, p);
      } else if (active) {
        const p = ease((t - active.t0) / (active.t1 - active.t0));
        const wob = 0.5 + 0.5 * Math.sin(p * Math.PI * 2 * 2.5 - Math.PI / 2);
        placePencil(active.x + active.w * p, top + height * (0.15 + 0.85 * wob), 1);
      } else if (t < lastInk.t1) {
        // lifting between letters: glide from the end of the previous one to the next
        const next = segs.find((s) => !s.ghost && s.t0 > t)!;
        const prev = [...segs].reverse().find((s) => !s.ghost && s.t1 < t)!;
        const p = clamp01((t - prev.t1) / (next.t0 - prev.t1));
        const lift = Math.sin(p * Math.PI) * 28;
        placePencil(prev.x + prev.w + (next.x - prev.x - prev.w) * p, top + height * 0.4 - lift, 1);
      } else if (t < lineEnd) {
        const p = clamp01((t - lastInk.t1) / (lineStart - lastInk.t1));
        const start = line.getPointAtLength(0);
        if (t < lineStart) {
          const fx = lastInk.x + lastInk.w;
          const fy = top + height * 0.4;
          placePencil(fx + (start.x - fx) * p, fy + (start.y - fy) * p - Math.sin(p * Math.PI) * 40, 1);
        } else {
          const pt = line.getPointAtLength(len * lp);
          placePencil(pt.x, pt.y, 1);
        }
      } else {
        // walk off and fade
        const p = clamp01((t - lineEnd) / 0.6);
        const end = line.getPointAtLength(len);
        placePencil(end.x + 40 * p, end.y - 60 * p, 1 - p);
      }

      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) {
          last = 0;
          raf = requestAnimationFrame(frame);
        }
      },
      { threshold: 0.15 },
    );
    io.observe(svg);
    // start hidden until the first frame runs
    setRects(() => 0);
    line.style.strokeDashoffset = `${len}`;
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [layout]);

  return (
    <svg
      ref={svgRef}
      viewBox={layout?.vb ?? "0 0 1000 300"}
      className="hg-hand mx-auto block h-auto w-full max-w-[980px] overflow-visible"
      role="img"
      aria-label={text}
    >
      <defs>
        <filter id="hg-graphite" x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.32" result="g" />
          <feComposite in="d" in2="g" operator="in" />
        </filter>
        <clipPath id="hg-hand-clip">
          {layout
            ? layout.segs.map((s, i) => (
                <rect
                  key={i}
                  ref={(r) => {
                    rectRefs.current[i] = r;
                  }}
                  x={s.x}
                  y={BASE - FS * 1.3}
                  width={0}
                  height={FS * 2}
                />
              ))
            : <rect x="-5000" y="-5000" width="10000" height="10000" />}
        </clipPath>
      </defs>

      <g ref={inkRef} filter="url(#hg-graphite)" style={{ color }}>
        <text
          ref={textRef}
          x="0"
          y={BASE}
          fontSize={FS}
          fill="currentColor"
          clipPath="url(#hg-hand-clip)"
          style={{ fontFamily: hand.style.fontFamily, fontWeight: 700 }}
        >
          {text}
        </text>
        <path
          ref={lineRef}
          d={layout?.line ?? ""}
          fill="none"
          stroke="currentColor"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </g>

      {/* the pencil: tip at (0,0), body leaning up and to the right */}
      <g ref={pencilRef} style={{ opacity: 0 }} aria-hidden="true">
        <g transform="rotate(38) scale(1.05)" style={{ filter: "drop-shadow(0 6px 6px rgba(0,0,0,.35))" }}>
          <polygon points="0,0 -12,-36 12,-36" fill="#F1D2A2" />
          <polygon points="0,0 -4,-12 4,-12" fill="#2B2B2B" />
          <rect x="-12" y="-150" width="8" height="114" fill="#E8A600" />
          <rect x="-4" y="-150" width="8" height="114" fill="#FFD447" />
          <rect x="4" y="-150" width="8" height="114" fill="#F2B705" />
          <rect x="-12.5" y="-170" width="25" height="20" fill="#AEB8BF" />
          <rect x="-12.5" y="-164" width="25" height="2.5" fill="#8C979E" />
          <rect x="-12.5" y="-157" width="25" height="2.5" fill="#8C979E" />
          <rect x="-12" y="-192" width="24" height="23" rx="6" fill="#F08DA0" />
        </g>
      </g>
    </svg>
  );
}
