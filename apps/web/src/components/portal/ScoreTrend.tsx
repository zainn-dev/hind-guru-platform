"use client";

import React, { useEffect, useRef, useState } from "react";

export type TrendPoint = { label: string; date: string; you: number; batch: number };

const GREEN = "#2E9E44";
const REF = "#8A97A0";
const H = 240;
const PAD = { top: 16, right: 16, bottom: 34, left: 40 };

/** Line chart of the student's % per test against the batch average, with a snapping crosshair. */
export function ScoreTrend({ points, youLabel = "Your score" }: { points: TrendPoint[]; youLabel?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(640);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e!.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const innerW = w - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW);
  const y = (v: number) => PAD.top + innerH - (Math.max(0, Math.min(100, v)) / 100) * innerH;
  const path = (key: "you" | "batch") => points.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p[key])}`).join(" ");

  function pick(clientX: number) {
    const rect = wrap.current!.getBoundingClientRect();
    const px = clientX - rect.left;
    let best = 0;
    points.forEach((_, i) => {
      if (Math.abs(x(i) - px) < Math.abs(x(best) - px)) best = i;
    });
    setHover(best);
  }

  const labelEvery = Math.max(1, Math.ceil(points.length / Math.max(1, Math.floor(innerW / 90))));
  const hp = hover !== null ? points[hover] : null;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-4 text-[12.5px] text-slate-600" aria-hidden="true">
        <span className="inline-flex items-center gap-1.5">
          <svg width="18" height="8"><line x1="0" y1="4" x2="18" y2="4" stroke={GREEN} strokeWidth="2" /></svg>
          {youLabel}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <svg width="18" height="8"><line x1="0" y1="4" x2="18" y2="4" stroke={REF} strokeWidth="2" strokeDasharray="4 3" /></svg>
          Batch average
        </span>
      </div>

      <div
        ref={wrap}
        className="relative touch-pan-y overflow-hidden"
        onPointerMove={(e) => pick(e.clientX)}
        onPointerDown={(e) => pick(e.clientX)}
        onPointerLeave={() => setHover(null)}
      >
        <svg width={w} height={H} role="img" aria-label="Your test percentage compared with the batch average; the table below lists every value.">
          {[0, 25, 50, 75, 100].map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={w - PAD.right} y1={y(t)} y2={y(t)} stroke="#E8ECEF" strokeWidth="1" />
              <text x={PAD.left - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" fontSize="11" fill="#667085">
                {t}%
              </text>
            </g>
          ))}
          {points.map((p, i) =>
            (i % labelEvery === 0 && points.length - 1 - i >= labelEvery) || i === points.length - 1 ? (
              <text
                key={p.date + i}
                x={x(i)}
                y={H - 12}
                textAnchor={points.length > 1 && i === 0 ? "start" : points.length > 1 && i === points.length - 1 ? "end" : "middle"}
                fontSize="11"
                fill="#667085"
              >
                {new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
              </text>
            ) : null,
          )}

          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={PAD.top + innerH} stroke="#B8C2C9" strokeWidth="1" />}

          <path d={path("batch")} fill="none" stroke={REF} strokeWidth="2" strokeDasharray="4 3" strokeLinejoin="round" />
          <path d={path("you")} fill="none" stroke={GREEN} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          {points.map((p, i) => (
            <circle key={i} cx={x(i)} cy={y(p.you)} r={hover === i ? 5 : 4} fill={GREEN} stroke="#fff" strokeWidth="2" />
          ))}
          {points.length > 0 && (
            <text x={x(points.length - 1)} y={y(points[points.length - 1]!.you) - 12} textAnchor="middle" fontSize="12" fontWeight="600" fill="#01202B">
              {points[points.length - 1]!.you}%
            </text>
          )}
        </svg>

        {hp && hover !== null && (
          <div
            className="pointer-events-none absolute top-2 z-10 min-w-[150px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] shadow-md"
            style={{ left: Math.min(Math.max(x(hover) - 75, 0), w - 160) }}
          >
            <div className="truncate font-medium text-slate-500">{hp.label}</div>
            <div className="mt-1 flex items-center gap-2">
              <svg width="12" height="4" aria-hidden="true"><line x1="0" y1="2" x2="12" y2="2" stroke={GREEN} strokeWidth="2" /></svg>
              <span className="font-semibold text-[#01202B]">{hp.you}%</span>
              <span className="text-slate-500">{youLabel === "Your score" ? "you" : youLabel.toLowerCase()}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="12" height="4" aria-hidden="true"><line x1="0" y1="2" x2="12" y2="2" stroke={REF} strokeWidth="2" strokeDasharray="3 2" /></svg>
              <span className="font-semibold text-[#01202B]">{hp.batch}%</span>
              <span className="text-slate-500">batch average</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
