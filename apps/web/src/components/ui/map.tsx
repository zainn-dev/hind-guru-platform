"use client";

import { useId, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

/**
 * Dotted map with animated connection arcs, adapted from the "WorldMap" component.
 *
 * Differences from the original:
 * - The dotted grid is precomputed with dotted-map (see scripts/build-branch-map.mjs) and passed
 *   in as `map`, so the browser never loads dotted-map or the world's country shapes.
 * - Points use that map's own x/y units instead of lat/lng.
 * - Labels are HTML pills placed beside each pin (`side`) so they stay crisp at any size.
 * - `active` / `onActiveChange` let a list outside the map highlight a pin.
 * - No next-themes: the site has a single light theme.
 */

export type MapPoint = {
  id: string;
  x: number;
  y: number;
  label?: string;
  side?: "left" | "right" | "below" | "above";
  /** Bigger, yellow pin (head office). */
  emphasis?: boolean;
};
export type DottedMapData = { width: number; height: number; dots: string };

interface MapProps {
  map: DottedMapData;
  dots?: Array<{ start: MapPoint; end: MapPoint }>;
  lineColor?: string;
  dotColor?: string;
  showLabels?: boolean;
  labelClassName?: string;
  animationDuration?: number;
  loop?: boolean;
  active?: string | null;
  onActiveChange?: (id: string | null) => void;
  className?: string;
  /** Overlays inside the map frame (legend, inset…). */
  children?: ReactNode;
}

const pct = (t: number) => `${(Math.min(1, Math.max(0, t)) * 100).toFixed(2)}%`;

const LABEL_SHIFT: Record<NonNullable<MapPoint["side"]>, string> = {
  left: "translate(calc(-100% - 10px), -50%)",
  right: "translate(10px, -50%)",
  below: "translate(-50%, 9px)",
  above: "translate(-50%, calc(-100% - 9px))",
};

export function WorldMap({
  map,
  dots = [],
  lineColor = "#2E9E44",
  dotColor = "rgba(20, 83, 45, 0.32)",
  showLabels = true,
  labelClassName,
  animationDuration = 2,
  loop = true,
  active = null,
  onActiveChange,
  className,
  children,
}: MapProps) {
  const uid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const animate = loop && !reduce;
  const { width: W, height: H } = map;

  const createCurvedPath = (start: MapPoint, end: MapPoint) => {
    const midX = (start.x + end.x) / 2;
    const lift = Math.max(3, Math.hypot(end.x - start.x, end.y - start.y) * 0.32);
    const midY = Math.min(start.y, end.y) - lift;
    return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
  };

  // Each place once, even when several arcs share it.
  const points = new Map<string, MapPoint>();
  for (const d of dots) {
    if (!points.has(d.start.id)) points.set(d.start.id, d.start);
    if (!points.has(d.end.id)) points.set(d.end.id, d.end);
  }

  const staggerDelay = 0.35;
  const totalAnimationTime = dots.length * staggerDelay + animationDuration;
  const pauseTime = 2;
  const fullCycleDuration = totalAnimationTime + pauseTime;

  return (
    <div className={cn("relative w-full select-none font-sans", className)} style={{ aspectRatio: `${W} / ${H}` }}>
      {/* the dotted land, softly faded at the frame edges */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_55%,transparent_100%)]"
        aria-hidden="true"
      >
        <path d={map.dots} fill="none" stroke={dotColor} strokeWidth={0.42} strokeLinecap="round" strokeDasharray="0 1" />
      </svg>

      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        {dots.map((dot, i) => {
          const d = createCurvedPath(dot.start, dot.end);
          const startTime = (i * staggerDelay) / fullCycleDuration;
          const endTime = (i * staggerDelay + animationDuration) / fullCycleDuration;
          const resetTime = totalAnimationTime / fullCycleDuration;
          const on = active === dot.end.id;
          return (
            <g key={`path-${dot.end.id}-${i}`}>
              {/* faint full route underneath so every connection reads even mid-animation */}
              <path d={d} fill="none" stroke={lineColor} strokeOpacity={on ? 0.7 : 0.38} strokeWidth={on ? 0.45 : 0.32} strokeDasharray="0.9 0.7" />
              {/* draw → hold → retract, on the same clock as the travelling dot (keyframes below) */}
              <path
                d={d}
                fill="none"
                stroke={lineColor}
                strokeWidth={on ? 0.75 : 0.55}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={animate ? 1 : undefined}
                style={animate ? { animation: `${uid}-arc${i} ${fullCycleDuration}s ease-in-out infinite` } : undefined}
              />
              {animate && (
                <style
                  dangerouslySetInnerHTML={{
                    __html: `@keyframes ${uid}-arc${i}{0%,${pct(startTime)}{stroke-dashoffset:1;opacity:0}${pct(startTime + 0.002)}{opacity:1}${pct(endTime)},${pct(resetTime)}{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:1;opacity:1}}@keyframes ${uid}-dot${i}{0%,${pct(startTime)}{offset-distance:0%;opacity:0}${pct(startTime + 0.01)}{opacity:1}${pct(endTime)}{offset-distance:100%;opacity:1}${pct(resetTime)},100%{offset-distance:100%;opacity:0}}`,
                  }}
                />
              )}
              {animate && (
                <circle
                  r="0.8"
                  fill="#FFD447"
                  stroke="#14532D"
                  strokeWidth="0.25"
                  style={{
                    offsetPath: `path('${d}')`,
                    offsetRotate: "0deg",
                    opacity: 0,
                    animation: `${uid}-dot${i} ${fullCycleDuration}s ease-in-out infinite`,
                  }}
                />
              )}
            </g>
          );
        })}

        {[...points.values()].map((p, i) => {
          const on = active === p.id;
          const r = p.emphasis ? 1.25 : 0.9;
          return (
            <g
              key={`pin-${p.id}`}
              className={onActiveChange ? "cursor-pointer" : undefined}
              onPointerEnter={() => onActiveChange?.(p.id)}
              onPointerLeave={() => onActiveChange?.(null)}
            >
              {/* generous invisible hit target */}
              <circle cx={p.x} cy={p.y} r={3} fill="transparent" />
              <circle cx={p.x} cy={p.y} r={r} fill={p.emphasis ? "#FFD447" : lineColor} opacity={0.45}>
                {!reduce && (
                  <>
                    <animate attributeName="r" from={r} to={r * 4} dur="2.2s" begin={`${(i % 4) * 0.4}s`} repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.55" to="0" dur="2.2s" begin={`${(i % 4) * 0.4}s`} repeatCount="indefinite" />
                  </>
                )}
              </circle>
              <circle
                cx={p.x}
                cy={p.y}
                r={on ? r * 1.35 : r}
                fill={p.emphasis ? "#FFD447" : lineColor}
                stroke={p.emphasis ? "#14532D" : "#FFFFFF"}
                strokeWidth={p.emphasis ? 0.4 : 0.3}
                style={{ transition: "r 0.25s ease" }}
              />
            </g>
          );
        })}
      </svg>

      {showLabels &&
        [...points.values()].map((p, i) =>
          p.label ? (
            <motion.span
              key={`label-${p.id}`}
              initial={reduce ? false : { opacity: 0, y: 4 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 * i + 0.2, duration: 0.45 }}
              className="pointer-events-none absolute z-[1]"
              style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
            >
              <span
                className={cn(
                  "block whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[10px] font-semibold leading-tight shadow-sm transition-colors duration-200 sm:px-2 sm:text-xs",
                  active === p.id
                    ? "border-[#1E7330] bg-[#1E7330] text-white"
                    : p.emphasis
                      ? "border-[#F2BE1A] bg-[#FFD447] text-[#14532D]"
                      : "border-[#D6ECDA] bg-white/95 text-[#01202B]",
                  labelClassName,
                )}
                style={{ transform: LABEL_SHIFT[p.side ?? "above"] }}
              >
                {p.label}
              </span>
            </motion.span>
          ) : null,
        )}

      {children}
    </div>
  );
}

export default WorldMap;
