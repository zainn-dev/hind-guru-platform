import React from "react";

/**
 * Hand-drawn style 2D doodles (Udemy-like) — tiny decorative SVGs that inherit `currentColor`.
 * Position/size/colour them with Tailwind classes, add a `dd-*` animation class for motion.
 *   <Doodle name="star" className="absolute top-6 left-10 h-6 w-6 text-[#FFD447] dd-twinkle" />
 */

export type DoodleName =
  | "squiggle"
  | "star"
  | "sparkle"
  | "spiral"
  | "arrow"
  | "scribble"
  | "plane"
  | "bulb"
  | "atom"
  | "dots"
  | "zigzag"
  | "book"
  | "plus"
  | "cap";

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const SHAPES: Record<DoodleName, React.ReactNode> = {
  squiggle: <path {...STROKE} d="M4 28 C10 16, 16 40, 24 28 S 38 16, 44 28" />,
  star: <polygon fill="currentColor" points="24,4 29.5,17 43.5,18 32.5,27 36,41 24,33.5 12,41 15.5,27 4.5,18 18.5,17" />,
  sparkle: <path fill="currentColor" d="M24 3 C26 18 30 22 45 24 C30 26 26 30 24 45 C22 30 18 26 3 24 C18 22 22 18 24 3 Z" />,
  spiral: <path {...STROKE} d="M24 24 c3 0 4 3 2 5 c-3 3 -8 1 -8 -3 c0 -6 7 -9 12 -6 c6 4 5 13 -2 16 c-8 4 -18 -1 -18 -10 c0 -10 10 -17 20 -15" />,
  arrow: (
    <>
      <path {...STROKE} d="M6 40 C10 18, 26 8, 40 14" />
      <path {...STROKE} d="M32 8 L41 14 L33 21" />
    </>
  ),
  scribble: <path {...STROKE} d="M24 6 C38 6 44 16 42 26 C40 38 26 44 16 40 C6 36 4 24 10 14 C14 8 22 5 31 8" />,
  plane: (
    <>
      <path {...STROKE} fill="#FFFFFF" d="M4 22 L44 6 L32 42 L22 28 Z" />
      <path {...STROKE} d="M22 28 L44 6" />
    </>
  ),
  bulb: (
    <>
      <path {...STROKE} d="M24 8 a11 11 0 0 1 6.5 19.9 V32 h-13 v-4.1 A11 11 0 0 1 24 8 Z" />
      <path {...STROKE} d="M19 37 h10 M21 42 h6 M24 2 v2 M8 18 h-3 M43 18 h-3 M12 7 l2 2 M36 7 l-2 2" />
    </>
  ),
  atom: (
    <>
      <ellipse {...STROKE} cx="24" cy="24" rx="19" ry="7" />
      <ellipse {...STROKE} cx="24" cy="24" rx="19" ry="7" transform="rotate(60 24 24)" />
      <ellipse {...STROKE} cx="24" cy="24" rx="19" ry="7" transform="rotate(120 24 24)" />
      <circle cx="24" cy="24" r="3" fill="currentColor" />
    </>
  ),
  dots: (
    <g fill="currentColor">
      {[8, 24, 40].flatMap((y) => [8, 24, 40].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" />))}
    </g>
  ),
  zigzag: <path {...STROKE} d="M4 30 L12 18 L20 30 L28 18 L36 30 L44 18" />,
  book: (
    <>
      <path {...STROKE} d="M5 12 C13 10 19 12 24 16 C29 12 35 10 43 12 V38 C35 36 29 38 24 41 C19 38 13 36 5 38 Z" />
      <path {...STROKE} d="M24 16 V41" />
    </>
  ),
  plus: <path {...STROKE} d="M24 8 V40 M8 24 H40" />,
  cap: (
    <>
      <path {...STROKE} d="M4 18 L24 9 L44 18 L24 27 Z" />
      <path {...STROKE} d="M12 22 V32 C18 37 30 37 36 32 V22 M44 18 V30" />
    </>
  ),
};

export function Doodle({ name, className = "h-6 w-6" }: { name: DoodleName; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className={`pointer-events-none select-none ${className}`}>
      {SHAPES[name]}
    </svg>
  );
}
