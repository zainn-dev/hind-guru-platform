"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import "./RootTreeLoader.css";

/**
 * Full-screen preloader: a procedurally grown tree (seeded, so the same seed = the same tree)
 * whose roots, trunk and branches draw in with CSS, leaves pop in, and then the wind takes them.
 *
 * - SVG + CSS: growth (stroke-dashoffset), leaf pop + flutter. Starts at first paint (SSR markup).
 * - <canvas> + one rAF loop: wind & gusts, crown sway, falling leaves (flutter, flip, landing),
 *   glowing motes. Detached SVG leaves are hidden through refs (no React re-render).
 *
 * Props: `progress` (0–100, controlled) or auto-play over `duration`; `onComplete` fires after the exit.
 * `children` sits just under the roots (the site puts its pencil-written wordmark there).
 */

const LEAF_D = "M0 0 C4 -5 4 -13 0 -18 C-4 -13 -4 -5 0 0 Z";
const GREENS = ["#5f9e3a", "#6fb043", "#4f8a2f", "#7dbb52", "#5a9636"];
const AUTUMN = ["#a9c544", "#c9b23a", "#d8962f", "#8fbf4a"];
const STAGES: Array<[number, string]> = [
  [0, "Planting roots"],
  [20, "Growing branches"],
  [45, "Sprouting leaves"],
  [75, "Almost there"],
  [100, "Ready"],
];

type Seg = { d: string; w: number; delay: number; dur: number };
type Leaf = { x: number; y: number; r: number; s: number; c: string; delay: number };
type Tree = { trunk: Seg[]; branches: Seg[]; roots: Seg[]; leaves: Leaf[] };

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f1 = (n: number) => Math.round(n * 10) / 10;
const f2 = (n: number) => Math.round(n * 100) / 100;
const DEG = 180 / Math.PI;

/** Point + heading (radians from straight up, clockwise) on a quadratic curve. */
function qp(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, t: number) {
  const u = 1 - t;
  return {
    x: u * u * x0 + 2 * u * t * cx + t * t * x1,
    y: u * u * y0 + 2 * u * t * cy + t * t * y1,
    a: Math.atan2(2 * u * (cx - x0) + 2 * t * (x1 - cx), -(2 * u * (cy - y0) + 2 * t * (y1 - cy))),
  };
}

/** Builds the whole tree from a seed. Ground at (200, 300); the viewBox is 0 -30 400 490. */
export function buildTree(seed: number): Tree {
  const rnd = mulberry32(seed);
  const R = (a: number, b: number) => a + rnd() * (b - a);
  const pick = <T,>(arr: T[]) => arr[Math.floor(rnd() * arr.length)]!;
  const trunk: Seg[] = [];
  const branches: Seg[] = [];
  const roots: Seg[] = [];
  const leaves: Leaf[] = [];

  // Trunk: four twisted strands, ground → (200, 190)
  [-6, -2, 2.5, 6].forEach((o, i) => {
    const d = `M${f1(200 + o * 1.4)} 300C${f1(200 - o * 1.1 + R(-3, 3))} 266 ${f1(200 + o * 0.9 + R(-3, 3))} 226 ${f1(200 + o * 0.35)} 190`;
    trunk.push({ d, w: f1(R(5, 7)), delay: f2(0.2 + i * 0.06), dur: 0.9 });
  });

  const addLeaf = (x: number, y: number, deg: number, delay: number) =>
    leaves.push({ x: f1(x), y: f1(y), r: f1(deg), s: f2(R(0.85, 1.35)), c: pick(GREENS), delay: f2(delay) });

  // Crown: 6 limbs, recursive branching (depth 0..4)
  const MAXD = 4;
  const grow = (x: number, y: number, a: number, len: number, w: number, depth: number, t0: number) => {
    const ex = Math.min(388, Math.max(12, x + Math.sin(a) * len));
    const ey = Math.max(-24, y - Math.cos(a) * len);
    const bend = R(-0.22, 0.22) * len;
    const cx = (x + ex) / 2 + Math.cos(a) * bend;
    const cy = (y + ey) / 2 + Math.sin(a) * bend;
    const dur = 0.26 + len / 130;
    branches.push({ d: `M${f1(x)} ${f1(y)}Q${f1(cx)} ${f1(cy)} ${f1(ex)} ${f1(ey)}`, w: f2(w), delay: f2(t0), dur: f2(dur) });

    if (depth >= MAXD - 1) {
      const n = 2;
      let side = rnd() < 0.5 ? 1 : -1;
      for (let k = 0; k < n; k++) {
        const t = R(0.3, 0.85);
        const p = qp(x, y, cx, cy, ex, ey, t);
        side = -side;
        addLeaf(p.x, p.y, p.a * DEG + side * R(25, 50) + R(-20, 20), t0 + dur * t + 0.15);
      }
    }
    const tEnd = t0 + dur * 0.85;
    if (depth === MAXD) {
      const p = qp(x, y, cx, cy, ex, ey, 1);
      addLeaf(ex, ey, p.a * DEG + R(-20, 20), tEnd + 0.1);
      return;
    }
    const n = rnd() < 0.24 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const spread = n === 2 ? (i === 0 ? -1 : 1) * R(0.28, 0.52) : (i - 1) * R(0.4, 0.58);
      grow(ex, ey, (a + spread + R(-0.15, 0.15)) * 0.95, len * R(0.68, 0.83), w * 0.62, depth + 1, tEnd - 0.04);
    }
  };
  [-1.05, -0.55, -0.15, 0.2, 0.6, 1.05].forEach((a, i) => grow(200, 192, a, R(52, 64), 5.6, 0, 0.75 + i * 0.03));

  // Roots: wiry zig-zag chains pulled toward straight down, thinning fast, few side roots.
  const chain = (x: number, y: number, a: number, len: number, w: number, depth: number, t0: number, segs: number) => {
    let sx = x;
    let sy = y;
    let ang = a;
    let l = len;
    let ww = w;
    let t = t0;
    let zig = rnd() < 0.5 ? 1 : -1;
    for (let s = 0; s < segs; s++) {
      const ex = sx + Math.sin(ang) * l;
      const ey = sy + Math.cos(ang) * l;
      zig = -zig;
      const b = zig * R(0.12, 0.32) * l;
      const qx = (sx + ex) / 2 + Math.cos(ang) * b;
      const qy = (sy + ey) / 2 - Math.sin(ang) * b;
      const dur = 0.25 + l / 140;
      roots.push({ d: `M${f1(sx)} ${f1(sy)}Q${f1(qx)} ${f1(qy)} ${f1(ex)} ${f1(ey)}`, w: f2(Math.max(0.6, ww)), delay: f2(t), dur: f2(dur) });
      if (depth < 2 && s < segs - 1 && rnd() < 0.45) {
        chain(ex, ey, ang + (rnd() < 0.5 ? -1 : 1) * R(0.6, 1), l * 0.55, ww * 0.5, depth + 1, t + dur * 0.8, rnd() < 0.5 ? 2 : 3);
      }
      t += dur * 0.85;
      sx = ex;
      sy = ey;
      ang = ang * 0.75 + R(-0.32, 0.32);
      l *= R(0.72, 0.92);
      ww *= 0.68;
    }
  };
  const ROOT_LEN = [30, 40, 46, 36, 26];
  [-0.95, -0.35, 0.05, 0.5, 1.25].forEach((a, i) => chain(200 + a * 7, 299, a, ROOT_LEN[i]!, 4.6, 0, 0.1 + i * 0.04, rnd() < 0.5 ? 3 : 4));

  return { trunk, branches, roots, leaves };
}

type Props = {
  progress?: number;
  duration?: number;
  seed?: number;
  onComplete?: () => void;
  /** Fires when the fade-out starts (e.g. to unlock page scroll). */
  onExitStart?: () => void;
  /** Click / any key jumps straight to the exit. */
  skippable?: boolean;
  /** Seconds-long finale gust before the fade-out starts (ms). */
  finaleMs?: number;
  /** Shown instead of the stage labels ("Planting roots" …), e.g. a brand tagline. */
  caption?: React.ReactNode;
  /** Ruled notebook-page background (lines, red margin, punched holes). */
  notebook?: boolean;
  id?: string;
  children?: React.ReactNode;
};

type Fall = {
  x: number; y: number; vx: number; vy: number; rot: number; vr: number; flip: number; vf: number;
  f: number; ph: number; amp: number; c: string; s: number; a: number; landed: boolean; rest: number; side: number;
};
type Mote = { x: number; y: number; vy: number; ph: number; sz: number; tw: number };

const groundY = (x: number) => 300 + 3 * (1 - ((x - 200) / 130) ** 2);
const segStyle = (s: Seg) => ({ "--d": `${s.delay}s`, "--t": `${s.dur}s` }) as React.CSSProperties;

export function RootTreeLoader({ progress, duration = 9000, seed = 7, onComplete, onExitStart, skippable = true, finaleMs = 1900, caption, notebook = false, id, children }: Props) {
  const tree = useMemo(() => buildTree(seed), [seed]);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const crownRef = useRef<HTMLDivElement>(null);
  const groundRef = useRef<SVGPathElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const sproutRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLDivElement>(null);
  const leafEls = useRef<(SVGGElement | null)[]>([]);
  const progRef = useRef(progress);
  progRef.current = progress;
  const cbRef = useRef({ onComplete, onExitStart });
  cbRef.current = { onComplete, onExitStart };
  const [label, setLabel] = useState(STAGES[0]![1]);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const crown = crownRef.current;
    const fill = fillRef.current;
    const sprout = sproutRef.current;
    const pct = pctRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !stage || !canvas || !crown || !fill || !sprout || !pct || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? Math.min(duration, 1200) : duration;
    const R = (a: number, b: number) => a + Math.random() * (b - a);
    const timers: number[] = [];

    // canvas maps 1:1 onto the SVG's viewBox (0 -30 400 490) wherever the stage sits on screen
    let dpr = 1;
    let W = 0;
    let H = 0;
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = root.clientWidth;
      H = root.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    // share the clock with the CSS timeline (it started at first paint, before hydration)
    let t0 = performance.now();
    try {
      const anim = groundRef.current?.getAnimations?.()[0];
      if (anim && anim.currentTime != null) t0 -= Number(anim.currentTime);
    } catch {
      /* older browsers: start now */
    }

    const leaves = tree.leaves;
    const N = leaves.length;
    const shown = new Array<boolean>(N).fill(true);
    const regrowAt = new Float64Array(N);
    let hidden = 0;
    const falls: Fall[] = [];
    const leafPath = new Path2D(LEAF_D);

    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sg = sprite.getContext("2d");
    if (sg) {
      const g = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "rgba(255,248,210,1)");
      g.addColorStop(0.35, "rgba(255,226,130,0.55)");
      g.addColorStop(1, "rgba(255,220,120,0)");
      sg.fillStyle = g;
      sg.fillRect(0, 0, 64, 64);
    }
    const spawnMote = (initial: boolean): Mote => ({
      x: 200 + R(-150, 150),
      y: initial ? R(-10, 260) : R(180, 270),
      vy: R(6, 15),
      ph: R(0, 6.28),
      sz: R(1.4, 3.2),
      tw: R(1.2, 3),
    });
    const motes = Array.from({ length: 26 }, () => spawnMote(true));

    let wind = 6;
    let gust = 0;
    let nextGust = 3.6 + Math.random();
    let acc = 0;
    let sway = 0;
    let finaleAt = -1;
    let exitStarted = false;
    let lastPct = -1;
    let lastLabel = STAGES[0]![1];

    const startExit = () => {
      if (exitStarted) return;
      exitStarted = true;
      setExiting(true);
      cbRef.current.onExitStart?.();
      timers.push(window.setTimeout(() => cbRef.current.onComplete?.(), 800));
    };

    const detach = (i: number, t: number, finale: boolean) => {
      const el = leafEls.current[i];
      if (!el) return;
      el.style.opacity = "0";
      shown[i] = false;
      hidden += 1;
      regrowAt[i] = finale ? Infinity : t + R(6, 12);
      const L = leaves[i]!;
      const c = Math.cos(sway);
      const s = Math.sin(sway);
      const dx = L.x - 200;
      const dy = L.y - 300;
      const bx = 200 + dx * c - dy * s;
      const by = 300 + dx * s + dy * c;
      const rot = L.r / DEG + sway;
      falls.push({
        x: bx + Math.sin(rot) * 9 * L.s,
        y: by - Math.cos(rot) * 9 * L.s,
        vx: wind * 0.4,
        vy: R(0, 8),
        rot,
        vr: R(-1.5, 1.5),
        flip: R(0, Math.PI),
        vf: R(2, 5) * (Math.random() < 0.5 ? -1 : 1),
        f: R(1.4, 2.8),
        ph: R(0, 6.28),
        amp: R(10, 26),
        c: Math.random() < 0.35 ? AUTUMN[Math.floor(Math.random() * AUTUMN.length)]! : L.c,
        s: L.s,
        a: 0.6,
        landed: false,
        rest: 0,
        side: 1,
      });
    };
    const detachRandom = (t: number, finale: boolean) => {
      if (hidden >= N) return;
      for (let k = 0; k < 14; k++) {
        const i = Math.floor(Math.random() * N);
        if (shown[i] && t > leaves[i]!.delay + 0.7) return detach(i, t, finale);
      }
    };
    const regrow = (i: number) => {
      const el = leafEls.current[i];
      if (!el) return;
      el.style.setProperty("--d", "0s");
      el.style.animation = "none";
      void el.getBoundingClientRect();
      el.style.animation = "";
      el.style.opacity = "";
      shown[i] = true;
      hidden -= 1;
    };

    let last = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = (now - t0) / 1000;

      // read layout first, then write
      const rect = stage.getBoundingClientRect();
      const sc = rect.width / 400;
      const ox = rect.left;
      const oy = rect.top + 30 * sc;

      // progress UI
      const ctl = progRef.current;
      const p = ctl != null ? Math.max(0, Math.min(100, ctl)) : Math.min(100, ((t * 1000) / dur) * 100);
      fill.style.width = `${p}%`;
      sprout.style.left = `${p}%`;
      const pr = Math.floor(p);
      if (pr !== lastPct) {
        lastPct = pr;
        pct.textContent = `${pr}%`;
      }
      let lab = STAGES[0]![1];
      for (const [th, l] of STAGES) if (p >= th) lab = l;
      if (lab !== lastLabel) {
        lastLabel = lab;
        setLabel(lab);
      }
      if (p >= 100 && finaleAt < 0) {
        finaleAt = t;
        gust = Math.max(gust, 250);
        if (reduce) startExit();
      }
      const finale = finaleAt >= 0;
      if (finale && t - finaleAt >= finaleMs / 1000) startExit();
      if (reduce) return;

      // wind, gusts, sway
      if (!finale && t > 3.4 && t >= nextGust) {
        gust = Math.max(gust, R(70, 140));
        nextGust = t + R(5, 6);
      }
      gust *= Math.exp(-dt * 0.9);
      let target = 6 + Math.sin(t * 0.7) * 6 + gust;
      if (finale) target = Math.max(target, 240 + Math.sin(t * 3) * 30);
      wind += (target - wind) * Math.min(1, dt * 2.5);
      const deg = Math.sin(t * 1.3) * 0.7 + wind * 0.022 + Math.sin(t * 7.7) * gust * 0.005;
      sway = deg / DEG;
      crown.style.transform = `rotate(${deg.toFixed(3)}deg)`;

      // shed & regrow
      if (finale || t > 3.2) {
        acc += (finale ? 220 : 3.2 + gust * 0.1) * dt;
        while (acc >= 1) {
          acc -= 1;
          detachRandom(t, finale);
        }
      }
      if (!finale) for (let i = 0; i < N; i++) if (!shown[i] && t >= regrowAt[i]!) regrow(i);

      // draw
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr * sc, 0, 0, dpr * sc, dpr * ox, dpr * oy);
      const xmin = -ox / sc - 30;
      const xmax = (W - ox) / sc + 30;
      const ymax = (H - oy) / sc + 30;

      const fadeIn = Math.min(1, t / 2.5);
      for (const m of motes) {
        m.y -= m.vy * dt;
        m.x += (Math.sin(t * 0.9 + m.ph) * 9 + wind * 0.12) * dt;
        if (m.y < -25 || m.x < -20 || m.x > 420) Object.assign(m, spawnMote(false));
        ctx.globalAlpha = (0.3 + 0.4 * (0.5 + 0.5 * Math.sin(t * m.tw + m.ph))) * fadeIn;
        const s = m.sz * 6;
        ctx.drawImage(sprite, m.x - s / 2, m.y - s / 2, s, s);
      }

      for (let i = falls.length - 1; i >= 0; i--) {
        const L = falls[i]!;
        let gone = false;
        if (L.landed && finale) {
          L.landed = false;
          L.vy = -R(20, 50);
          L.vx = wind * 0.5;
        }
        if (L.landed) {
          L.x += wind * 0.05 * dt;
          L.rest += dt;
          L.a = L.rest < 3.5 ? 1 : 1 - (L.rest - 3.5) / 1.5;
          if (L.a <= 0) gone = true;
        } else {
          L.a = Math.min(1, L.a + dt * 3);
          const tvx = wind + Math.sin(t * L.f + L.ph) * L.amp;
          L.vx += (tvx - L.vx) * Math.min(1, dt * 1.6);
          const term = 28 + 45 * (1 - Math.abs(Math.cos(L.flip)));
          L.vy += (term - L.vy) * Math.min(1, dt * 1.8);
          L.flip += L.vf * dt;
          L.rot += (L.vr + L.vx * 0.004) * dt;
          L.x += L.vx * dt;
          L.y += L.vy * dt;
          if (!finale && L.vy > 0 && L.x > 75 && L.x < 325 && L.y >= groundY(L.x) - 2) {
            L.landed = true;
            L.y = groundY(L.x) - 1.5;
            L.side = Math.sin(L.rot) >= 0 ? 1 : -1;
            L.rest = 0;
          }
          if (L.y > ymax || L.x > xmax || L.x < xmin || L.y < -260) gone = true;
        }
        if (gone) {
          falls[i] = falls[falls.length - 1]!;
          falls.pop();
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, L.a);
        ctx.translate(L.x, L.y);
        const flipC = Math.cos(L.flip);
        if (L.landed) {
          ctx.rotate((L.side * Math.PI) / 2);
          ctx.scale(0.35 * L.s, L.s);
        } else {
          ctx.rotate(L.rot);
          ctx.scale((Math.abs(flipC) < 0.06 ? 0.06 * Math.sign(flipC || 1) : flipC) * L.s, L.s);
        }
        ctx.translate(0, 9);
        ctx.translate(1.6, 2.2);
        ctx.fillStyle = "rgba(40,60,20,0.16)";
        ctx.fill(leafPath);
        ctx.translate(-1.6, -2.2);
        ctx.fillStyle = L.c;
        ctx.fill(leafPath);
        if (!L.landed && flipC < 0) {
          ctx.fillStyle = "rgba(20,40,10,0.2)";
          ctx.fill(leafPath);
        }
        ctx.strokeStyle = "rgba(255,255,255,0.35)";
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(0, -1.5);
        ctx.lineTo(0, -15);
        ctx.stroke();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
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
      window.removeEventListener("resize", resize);
      root.removeEventListener("click", skip);
      window.removeEventListener("keydown", skip);
    };
  }, [tree, duration, skippable, finaleMs]);

  return (
    <div
      ref={rootRef}
      id={id}
      className={`rtl${notebook ? " rtl--notebook" : ""}${exiting ? " rtl--exit is-exit" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      {notebook ? <div className="rtl-paper" aria-hidden="true" /> : null}
      <div className="rtl-scene">
        <div ref={stageRef} className="rtl-stage">
          <div className="rtl-rays" aria-hidden="true" />
          <div className="rtl-halo" aria-hidden="true" />
          <svg className="rtl-svg" viewBox="0 -30 400 490" aria-hidden="true">
            <defs>
              <linearGradient id="rtl-root" gradientUnits="userSpaceOnUse" x1="0" y1="300" x2="0" y2="440">
                <stop offset="0" stopColor="#4a2a14" />
                <stop offset="1" stopColor="#7a4622" />
              </linearGradient>
              <radialGradient id="rtl-shadow-g">
                <stop offset="0" stopColor="#3d5a24" stopOpacity="0.22" />
                <stop offset="1" stopColor="#3d5a24" stopOpacity="0" />
              </radialGradient>
            </defs>

            <ellipse className="rtl-shadow" cx="200" cy="302" rx="130" ry="9" />
            <g className="rtl-roots" stroke="url(#rtl-root)">
              {tree.roots.map((s, i) => (
                <path key={i} className="rtl-seg" d={s.d} strokeWidth={s.w} pathLength={1} style={segStyle(s)} />
              ))}
            </g>
            <path
              ref={groundRef}
              className="rtl-seg rtl-ground"
              d="M70 300Q200 306 330 300"
              pathLength={1}
              style={{ "--d": "0.05s", "--t": "0.9s" } as React.CSSProperties}
            />
          </svg>
          {/* the crown sways as one GPU layer (no SVG re-raster per frame); its origin is the ground point */}
          <div ref={crownRef} className="rtl-crown">
            <svg className="rtl-svg" viewBox="0 -30 400 490" aria-hidden="true">
            <defs>
              <linearGradient id="rtl-bark" gradientUnits="userSpaceOnUse" x1="0" y1="190" x2="0" y2="300">
                <stop offset="0" stopColor="#3f4a1e" />
                <stop offset="0.5" stopColor="#4b3a1c" />
                <stop offset="1" stopColor="#4a2612" />
              </linearGradient>
              <g id="rtl-lf">
                <path d={LEAF_D} />
                <path d="M0 -1.5V-15" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.6" />
              </g>
            </defs>
              <g stroke="url(#rtl-bark)">
                {tree.trunk.map((s, i) => (
                  <path key={i} className="rtl-seg" d={s.d} strokeWidth={s.w} pathLength={1} style={segStyle(s)} />
                ))}
              </g>
              <g stroke="#3f3a1a">
                {tree.branches.map((s, i) => (
                  <path key={i} className="rtl-seg" d={s.d} strokeWidth={s.w} pathLength={1} style={segStyle(s)} />
                ))}
              </g>
              <g>
                {tree.leaves.map((l, i) => (
                  <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}>
                    <g
                      ref={(el) => {
                        leafEls.current[i] = el;
                      }}
                      className="rtl-leaf"
                      style={{ "--d": `${l.delay}s` } as React.CSSProperties}
                    >
                      <use href="#rtl-lf" fill={l.c} />
                    </g>
                  </g>
                ))}
              </g>
            </svg>
          </div>
        </div>

        {children ? <div className="rtl-brand">{children}</div> : null}

        <div className="rtl-ui">
          {caption ? (
            <div className="rtl-caption">{caption}</div>
          ) : (
          <div className="rtl-label">
            <span key={label}>
              {label.split("").map((ch, i) => (
                <span key={i} style={{ animationDelay: `${i * 30}ms` }}>
                  {ch === " " ? " " : ch}
                </span>
              ))}
            </span>
          </div>
          )}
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
      <canvas ref={canvasRef} className="rtl-canvas" aria-hidden="true" />
    </div>
  );
}
