import React from "react";

/**
 * "Tree of life" for the preloader, standing behind the Hind Guru wordmark: a twisted trunk grows
 * out of the ground line, branches draw themselves upward, a lush layered crown blooms open from the
 * trunk outward with yellow blossoms on top, roots spread below the ground, then leaves keep falling
 * and drifting across the screen.
 * Pure SVG + CSS (`.hg-tree*` / `.hg-leaf*` in globals.css) so it plays before React hydrates.
 * Everything is generated from a seeded random so server and browser render the same markup.
 * viewBox is 400 × 500 — `.hg-pre` sizes it with --th (height) and --tw (= 0.8 × height).
 */

const VB_W = 400;
const GROUND_Y = 330;
const TRUNK_TOP = { x: 200, y: 214 };

const BARK = "#4A2E17";
const BARK_MID = "#6B4423";
const BARK_LIGHT = "#8B5E34";
const LEAF_COLORS = ["#2E9E44", "#3DAA4F", "#5CC46E", "#1E7330", "#7CC26B", "#2E9E44", "#4CB25C"];

function seeded(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

type Seg = { d: string; w: number; delay: number };
type LeafSpot = { x: number; y: number; rot: number; s: number; color: string; delay: number };

/** Quadratic curve from (x,y) heading `ang` for `len`, bent sideways a little. */
function bentSegment(x: number, y: number, ang: number, len: number, bend: number) {
  const ex = x + Math.cos(ang) * len;
  const ey = y + Math.sin(ang) * len;
  const mx = (x + ex) / 2 - Math.sin(ang) * bend;
  const my = (y + ey) / 2 + Math.cos(ang) * bend;
  return { ex, ey, mx, my, d: `M${r1(x)} ${r1(y)} Q${r1(mx)} ${r1(my)} ${r1(ex)} ${r1(ey)}` };
}

/** Point and direction at t along a quadratic curve. */
function onCurve(x: number, y: number, mx: number, my: number, ex: number, ey: number, t: number) {
  const u = 1 - t;
  return {
    px: u * u * x + 2 * u * t * mx + t * t * ex,
    py: u * u * y + 2 * u * t * my + t * t * ey,
    dir: Math.atan2(2 * u * (my - y) + 2 * t * (ey - my), 2 * u * (mx - x) + 2 * t * (ex - mx)),
  };
}

const deg = (rad: number) => Math.round((rad * 180) / Math.PI);

const CANOPY = (() => {
  const rand = seeded(11);
  const branches: Seg[] = [];
  const leaves: LeafSpot[] = [];
  const MAX_DEPTH = 3;

  const grow = (x: number, y: number, ang: number, len: number, w: number, depth: number, start: number) => {
    const bend = (rand() - 0.5) * len * 0.35;
    const seg = bentSegment(x, y, ang, len, bend);
    branches.push({ d: seg.d, w: r1(w), delay: +start.toFixed(2) });
    const end = start + 0.3;

    // leaves along the outer branches, alternating sides
    if (depth >= 1) {
      const count = depth === MAX_DEPTH ? 3 : 2;
      for (let k = 0; k < count; k++) {
        const t = 0.35 + (k / count) * 0.6 + rand() * 0.08;
        const p = onCurve(x, y, seg.mx, seg.my, seg.ex, seg.ey, t);
        const side = k % 2 === 0 ? 1 : -1;
        leaves.push({
          x: r1(p.px),
          y: r1(p.py),
          rot: deg(p.dir) + side * (40 + Math.round(rand() * 25)),
          s: +(0.75 + rand() * 0.45 + depth * 0.05).toFixed(2),
          color: LEAF_COLORS[Math.floor(rand() * LEAF_COLORS.length)]!,
          delay: +(start + 0.15 + t * 0.3 + rand() * 0.2).toFixed(2),
        });
      }
    }

    if (depth === MAX_DEPTH) {
      // tip cluster
      for (let k = 0; k < 3; k++) {
        leaves.push({
          x: r1(seg.ex),
          y: r1(seg.ey),
          rot: deg(ang) + (k - 1) * 38 + Math.round((rand() - 0.5) * 16),
          s: +(0.9 + rand() * 0.4).toFixed(2),
          color: LEAF_COLORS[Math.floor(rand() * LEAF_COLORS.length)]!,
          delay: +(end + 0.05 + rand() * 0.25).toFixed(2),
        });
      }
      return;
    }

    const n = rand() < 0.35 ? 3 : 2;
    const spread = 0.42 + rand() * 0.12;
    for (let c = 0; c < n; c++) {
      // pull branches slightly upward so the crown stays a dome
      let a = ang + spread * (c - (n - 1) / 2) + (rand() - 0.5) * 0.18;
      a += (-Math.PI / 2 - a) * 0.12;
      grow(seg.ex, seg.ey, a, len * (0.7 + rand() * 0.1), w * 0.62, depth + 1, end - 0.05);
    }
  };

  // main limbs fanning out of the top of the trunk, from left (≈ -165°) to right (≈ -15°)
  const LIMBS = 7;
  for (let i = 0; i < LIMBS; i++) {
    const f = i / (LIMBS - 1);
    const ang = (-165 + f * 150 + (rand() - 0.5) * 8) * (Math.PI / 180);
    const upward = Math.sin(-ang); // 1 = straight up
    const len = 58 + upward * 18 + rand() * 6;
    const sx = TRUNK_TOP.x + (f - 0.5) * 18;
    grow(sx, TRUNK_TOP.y + 4, ang, len, 11 - Math.abs(f - 0.5) * 6, 0, 0.62 + Math.abs(f - 0.5) * 0.2);
  }
  return { branches, leaves };
})();

/**
 * The lush crown: overlapping foliage clumps in three layers (deep shade at the back, brand green
 * in the middle, sunlit highlights in front), filling a wide dome. They pop open from the trunk
 * outward once the branches have grown, then a few brand-yellow blossoms open on top.
 */
type Blob = { x: number; y: number; r: number; delay: number };
const CROWN = { cx: 200, cy: 128, rx: 172, ry: 104 };
const FOLIAGE = (() => {
  const rand = seeded(7);
  const layers: Blob[][] = [[], [], []];
  const delayFor = (x: number, y: number) => {
    const d = Math.hypot(x - TRUNK_TOP.x, y - TRUNK_TOP.y);
    return +(1.05 + (d / 190) * 0.95 + rand() * 0.18).toFixed(2);
  };
  const add = (layer: number, x: number, y: number, r: number) =>
    layers[layer]!.push({ x: r1(x), y: r1(y), r: r1(r), delay: +(delayFor(x, y) + layer * 0.12).toFixed(2) });
  // inside the dome? (flattened underside so the trunk and the wordmark stay clear)
  const inside = (x: number, y: number, k = 1) => {
    const nx = (x - CROWN.cx) / (CROWN.rx * k);
    const ny = (y - CROWN.cy) / (CROWN.ry * k * (y > CROWN.cy ? 0.62 : 1));
    return nx * nx + ny * ny <= 1;
  };
  // outline of the dome, so the edge reads as a scalloped canopy
  for (let i = 0; i <= 22; i++) {
    const th = Math.PI * (0.96 + (i / 22) * 1.08);
    const below = Math.sin(th) > 0;
    const x = CROWN.cx + Math.cos(th) * CROWN.rx * 0.86;
    const y = CROWN.cy + Math.sin(th) * CROWN.ry * (below ? 0.5 : 0.86);
    add(0, x, y, 30 + rand() * 12);
  }
  for (let i = 0; i < 9; i++) add(0, CROWN.cx + (i / 8 - 0.5) * CROWN.rx * 1.5, CROWN.cy + CROWN.ry * 0.42 + rand() * 6, 26 + rand() * 8);
  // body
  let tries = 0;
  while (layers[1]!.length < 30 && tries++ < 600) {
    const x = CROWN.cx + (rand() * 2 - 1) * CROWN.rx;
    const y = CROWN.cy + (rand() * 2 - 1) * CROWN.ry;
    if (inside(x, y, 0.9)) add(1, x, y, 22 + rand() * 14);
  }
  // sunlit highlights, mostly towards the top-left (the light comes from there)
  tries = 0;
  while (layers[2]!.length < 18 && tries++ < 600) {
    const x = CROWN.cx + (rand() * 2 - 1.15) * CROWN.rx * 0.85;
    const y = CROWN.cy + (rand() * 2 - 1.25) * CROWN.ry * 0.8;
    if (inside(x, y, 0.82)) add(2, x, y, 12 + rand() * 10);
  }
  const blossoms = Array.from({ length: 14 }, () => {
    let x = 0, y = 0;
    for (let k = 0; k < 50; k++) {
      x = CROWN.cx + (rand() * 2 - 1) * CROWN.rx;
      y = CROWN.cy + (rand() * 2 - 1) * CROWN.ry;
      if (inside(x, y, 0.85)) break;
    }
    return { x: r1(x), y: r1(y), s: +(0.8 + rand() * 0.5).toFixed(2), delay: +(2.35 + rand() * 0.7).toFixed(2) };
  });
  return { layers, blossoms };
})();

const FOLIAGE_FILL = ["url(#hg-fol-0)", "url(#hg-fol-1)", "url(#hg-fol-2)"];

const ROOTS = (() => {
  const rand = seeded(29);
  const roots: Seg[] = [];
  const grow = (x: number, y: number, ang: number, len: number, w: number, depth: number, start: number) => {
    const seg = bentSegment(x, y, ang, len, (rand() - 0.5) * len * 0.5);
    roots.push({ d: seg.d, w: r1(w), delay: +start.toFixed(2) });
    if (depth === 2) return;
    const n = rand() < 0.4 ? 3 : 2;
    for (let c = 0; c < n; c++) {
      let a = ang + 0.55 * (c - (n - 1) / 2) + (rand() - 0.5) * 0.3;
      a += (Math.PI / 2 - a) * 0.15; // keep heading down
      grow(seg.ex, seg.ey, a, len * (0.68 + rand() * 0.12), Math.max(w * 0.58, 0.8), depth + 1, start + 0.22);
    }
  };
  const MAIN = 5;
  for (let i = 0; i < MAIN; i++) {
    const f = i / (MAIN - 1);
    const ang = (28 + f * 124 + (rand() - 0.5) * 10) * (Math.PI / 180);
    grow(TRUNK_TOP.x + (f - 0.5) * 46, GROUND_Y - 2, ang, 34 + Math.sin(ang) * 16, 8.5 - Math.abs(f - 0.5) * 5, 0, 0.32 + rand() * 0.12);
  }
  return roots;
})();

/** Trunk silhouette: wide root flare at the ground, narrowing and leaning a touch as it rises. */
const TRUNK_BODY =
  "M160 332 C 180 324, 186 306, 186 288 C 186 266, 180 244, 184 214 L 216 214 C 220 244, 214 266, 214 288 C 214 306, 220 324, 242 332 Z";

/** Three strands that wind around each other — the "twisted" trunk. */
const TRUNK_STRANDS = [0, 2.1, 4.2].map((phase, i) => {
  const pts: string[] = [];
  for (let k = 0; k <= 16; k++) {
    const t = k / 16; // 0 = ground, 1 = top
    const y = GROUND_Y - 4 - t * (GROUND_Y - 4 - TRUNK_TOP.y);
    const half = 22 - t * 8 + (1 - t) * (1 - t) * 14;
    const x = 200 + Math.sin(t * Math.PI * 1.6 + phase) * half * 0.62;
    pts.push(`${k === 0 ? "M" : "L"}${r1(x)} ${r1(y)}`);
  }
  return { d: pts.join(" "), color: [BARK_LIGHT, "#7A5030", "#9A6B3E"][i]! };
});

/**
 * Falling leaves. fx/fy = start point as a fraction of the tree box (inside the crown);
 * dx/dy = how far it travels (vw / vh). "Gust" leaves fly far across the page.
 */
type Leaf = { fx: number; fy: number; dx: number; dy: number; delay: number; dur: number; size: number; color: string; sway: number; gust?: boolean };
const LEAVES: Leaf[] = (() => {
  const rand = seeded(42);
  const colors = ["#2E9E44", "#1E7330", "#5CC46E", "#2E9E44", "#F2BE1A", "#7ED38A", "#FFD447"];
  return Array.from({ length: 24 }, (_, i) => {
    const gust = i % 3 === 1;
    const dir = i % 2 === 0 ? -1 : 1;
    return {
      fx: +(0.12 + rand() * 0.76).toFixed(2),
      fy: +(0.06 + rand() * 0.36).toFixed(2),
      dx: gust ? dir * Math.round(30 + rand() * 30) : dir * Math.round(3 + rand() * 14),
      dy: gust ? Math.round(18 + rand() * 30) : Math.round(55 + rand() * 30),
      delay: +(1.6 + i * 0.12 + rand() * 0.1).toFixed(2),
      dur: +(gust ? 3.4 + rand() * 1 : 3.6 + rand() * 1.4).toFixed(2),
      size: Math.round(22 + rand() * 16),
      color: colors[Math.floor(rand() * colors.length)]!,
      sway: +(0.9 + rand() * 0.7).toFixed(2),
      gust,
    };
  });
})();

function LeafGlyph({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%">
      <path d="M12 1.5C18.5 5.5 20.5 14 12 22.5 3.5 14 5.5 5.5 12 1.5Z" fill={color} />
      <path d="M12 4v17M12 10l-3.5-2.5M12 14l4-3M12 17.5l-3-2" stroke="rgba(255,255,255,0.55)" strokeWidth="1" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Leaf drawn with its stalk at the origin, pointing along +x. */
const LEAF_D = "M0 0 C 3 -4.6, 9 -5.4, 15 0 C 9 5.4, 3 4.6, 0 0 Z";

export function PreloaderTree() {
  return (
    <>
      <div className="hg-tree" aria-hidden="true">
        <svg viewBox={`0 0 ${VB_W} 500`} width="100%" height="100%" overflow="visible">
          <defs>
            <radialGradient id="hg-tree-glow">
              <stop offset="0%" stopColor="#FFD447" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#FFD447" stopOpacity="0" />
            </radialGradient>
            {/* foliage clumps: lit from the top-left */}
            <radialGradient id="hg-fol-0" cx="0.38" cy="0.32" r="0.75">
              <stop offset="0%" stopColor="#2E9E44" />
              <stop offset="100%" stopColor="#14532D" />
            </radialGradient>
            <radialGradient id="hg-fol-1" cx="0.36" cy="0.3" r="0.75">
              <stop offset="0%" stopColor="#4CB25C" />
              <stop offset="70%" stopColor="#2E9E44" />
              <stop offset="100%" stopColor="#1E7330" />
            </radialGradient>
            <radialGradient id="hg-fol-2" cx="0.35" cy="0.3" r="0.8">
              <stop offset="0%" stopColor="#8FD889" />
              <stop offset="100%" stopColor="#5CC46E" />
            </radialGradient>
            <linearGradient id="hg-bark" x1="0" x2="1">
              <stop offset="0%" stopColor={BARK} />
              <stop offset="55%" stopColor={BARK_MID} />
              <stop offset="100%" stopColor={BARK} />
            </linearGradient>
          </defs>

          {/* sunlight behind the crown */}
          <circle className="hg-tree-glow" cx="200" cy="120" r="200" fill="url(#hg-tree-glow)" />

          {/* roots spreading under the ground */}
          <g className="hg-tree-roots">
            {ROOTS.map((r, i) => (
              <path key={i} className="hg-tree-root" d={r.d} strokeWidth={r.w} pathLength={1} style={{ animationDelay: `${r.delay}s` }} />
            ))}
          </g>

          {/* ground line, drawn outward from the trunk */}
          <path className="hg-tree-ground" d={`M200 ${GROUND_Y} C 150 ${GROUND_Y - 3}, 90 ${GROUND_Y + 2}, 34 ${GROUND_Y - 1}`} pathLength={1} />
          <path className="hg-tree-ground" d={`M200 ${GROUND_Y} C 250 ${GROUND_Y + 3}, 310 ${GROUND_Y - 2}, 366 ${GROUND_Y + 1}`} pathLength={1} />

          {/* twisted trunk */}
          <g className="hg-tree-trunk">
            <path d={TRUNK_BODY} fill="url(#hg-bark)" />
            {TRUNK_STRANDS.map((s, i) => (
              <path key={i} d={s.d} fill="none" stroke={s.color} strokeWidth="5" strokeLinecap="round" opacity="0.85" />
            ))}
          </g>

          <g className="hg-tree-crown">
            {FOLIAGE.layers[0]!.map((b, i) => (
              <circle key={i} className="hg-tree-blob" cx={b.x} cy={b.y} r={b.r} fill={FOLIAGE_FILL[0]} style={{ animationDelay: `${b.delay}s` }} />
            ))}
            {CANOPY.branches.map((b, i) => (
              <path key={i} className="hg-tree-branch" d={b.d} strokeWidth={b.w} pathLength={1} style={{ animationDelay: `${b.delay}s` }} />
            ))}
            {FOLIAGE.layers[1]!.map((b, i) => (
              <circle key={i} className="hg-tree-blob" cx={b.x} cy={b.y} r={b.r} fill={FOLIAGE_FILL[1]} style={{ animationDelay: `${b.delay}s` }} />
            ))}
            {CANOPY.leaves.map((l, i) => (
              <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`}>
                <path className="hg-tree-leaf" d={LEAF_D} fill={l.color} style={{ animationDelay: `${l.delay}s` }} />
              </g>
            ))}
            {FOLIAGE.layers[2]!.map((b, i) => (
              <circle key={i} className="hg-tree-blob is-light" cx={b.x} cy={b.y} r={b.r} fill={FOLIAGE_FILL[2]} style={{ animationDelay: `${b.delay}s` }} />
            ))}
            {FOLIAGE.blossoms.map((b, i) => (
              <g key={i} transform={`translate(${b.x} ${b.y}) scale(${b.s})`}>
                <g className="hg-tree-blossom" style={{ animationDelay: `${b.delay}s` }}>
                  {[0, 72, 144, 216, 288].map((a) => (
                    <ellipse key={a} cx="0" cy="-3.6" rx="2.6" ry="3.6" fill="#FFD447" transform={`rotate(${a})`} />
                  ))}
                  <circle r="1.9" fill="#F59E0B" />
                </g>
              </g>
            ))}
          </g>
        </svg>
      </div>

      <svg className="hg-wind" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M1000 120C820 70 700 190 520 130S220 80 0 150" style={{ animationDelay: "2s" }} />
        <path d="M0 210C160 170 280 250 440 200S740 150 960 220" style={{ animationDelay: "2.7s" }} />
        <path d="M1000 60C860 30 760 110 600 80S330 40 120 90" style={{ animationDelay: "3.4s" }} />
      </svg>

      <div className="hg-leaves" aria-hidden="true">
        {LEAVES.map((l, i) => (
          <span
            key={i}
            className={`hg-leaf${l.gust ? " is-gust" : ""}`}
            style={
              {
                "--fx": l.fx,
                "--fy": l.fy,
                "--dx": `${l.dx}vw`,
                "--dy": `${l.dy}vh`,
                "--delay": `${l.delay}s`,
                "--dur": `${l.dur}s`,
                "--sway": `${l.sway}s`,
                width: l.size,
                height: l.size,
              } as React.CSSProperties
            }
          >
            <span className="hg-leaf-y">
              <span className="hg-leaf-sway">
                <span className="hg-leaf-flip">
                  <LeafGlyph color={l.color} />
                </span>
              </span>
            </span>
          </span>
        ))}
      </div>
    </>
  );
}
