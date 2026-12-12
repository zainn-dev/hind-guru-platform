"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide cursor effect. The normal system cursor stays (crisp, no lag, never grows); behind it
 * a thin comet trail follows the mouse, and each click sends out a small spark burst.
 *
 * - Brand green on the page, turning brand yellow over links/buttons.
 * - On dark areas (the footer, or anything with data-cursor="light") it is yellow / white.
 * - Only for a real mouse/trackpad; off on touch screens, /admin, /teacher and with reduced motion.
 *
 * Tweak: TRAIL_MS (trail length in time), the colours in COLORS, BURST_* for the click sparks.
 */
const TRAIL_MS = 240;
const BURST_MS = 520;
const BURST_SPARKS = 8;
const OFF_ROUTES = ["/admin", "/teacher"];
const INTERACTIVE = 'a[href], button, [role="button"], summary, label[for], select, input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"], [data-cursor="hover"]';
const DARK = 'footer, [data-cursor="light"]';
const COLORS = {
  base: [46, 158, 68], // #2E9E44
  hover: [245, 190, 30], // brand yellow, a touch deeper so it reads on white
  dark: [255, 212, 71], // #FFD447
};

type Pt = { x: number; y: number; t: number };
type Burst = { x: number; y: number; t: number; rgb: number[] };

export function CustomCursor() {
  const pathname = usePathname();
  const off = OFF_ROUTES.some((p) => pathname?.startsWith(p));
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (off) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const trail: Pt[] = [];
    const bursts: Burst[] = [];
    let rgb = COLORS.base;
    let raf = 0;

    const pick = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      if (el?.closest(DARK)) rgb = COLORS.dark;
      else if (el?.closest(INTERACTIVE)) rgb = COLORS.hover;
      else rgb = COLORS.base;
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      while (trail.length && now - trail[0]!.t > TRAIL_MS) trail.shift();
      while (bursts.length && now - bursts[0]!.t > BURST_MS) bursts.shift();

      // comet trail: thin and faint at the tail, thicker and brighter near the pointer
      ctx.lineCap = "round";
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1]!;
        const b = trail[i]!;
        const life = 1 - (now - b.t) / TRAIL_MS;
        const pos = i / trail.length;
        const k = Math.max(0, life * pos);
        if (k <= 0) continue;
        ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${0.55 * k})`;
        ctx.lineWidth = 0.6 + 3.4 * k;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // click bursts: a quick ring plus sparks flying out
      for (const bu of bursts) {
        const p = (now - bu.t) / BURST_MS;
        const ease = 1 - Math.pow(1 - p, 3);
        const alpha = 1 - p;
        const [r, g, b] = bu.rgb;
        ctx.strokeStyle = `rgba(${r},${g},${b},${0.5 * alpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(bu.x, bu.y, 3 + 15 * ease, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.strokeStyle = `rgba(${r},${g},${b},${0.85 * alpha})`;
        for (let s = 0; s < BURST_SPARKS; s++) {
          const ang = (s / BURST_SPARKS) * Math.PI * 2 + Math.PI / BURST_SPARKS;
          const r1 = 8 + 14 * ease;
          const r2 = r1 + 5 * (1 - p);
          ctx.beginPath();
          ctx.moveTo(bu.x + Math.cos(ang) * r1, bu.y + Math.sin(ang) * r1);
          ctx.lineTo(bu.x + Math.cos(ang) * r2, bu.y + Math.sin(ang) * r2);
          ctx.stroke();
        }
      }

      raf = trail.length > 1 || bursts.length ? requestAnimationFrame(draw) : 0;
      if (!raf) ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pick(e.target);
      trail.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (trail.length > 40) trail.shift();
      wake();
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      pick(e.target);
      bursts.push({ x: e.clientX, y: e.clientY, t: performance.now(), rgb });
      wake();
    };
    const onLeave = () => {
      trail.length = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("resize", resize);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", resize);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [off]);

  if (off) return null;
  return <canvas ref={canvasRef} className="hg-cursor-fx" aria-hidden="true" />;
}
