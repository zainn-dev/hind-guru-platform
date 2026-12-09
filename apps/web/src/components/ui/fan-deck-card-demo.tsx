"use client";

import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { FanDeckCard, type DeckCard } from "@/components/ui/fan-deck-card";

/**
 * Fan Deck demo in the Hind Guru theme: the 2026 batches from the prospectus,
 * each with a small scene drawn in the logo greens and brand yellow.
 */

const G = { mint: "#ECF8EE", leaf: "#2E9E44", deep: "#1E7330", forest: "#14532D", sun: "#FFD447", gold: "#F2BE1A", ink: "#01202B" };

/** Sunrise over green hills: a new batch starting. */
function Sunrise({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6D6" />
          <stop offset="1" stopColor={G.mint} />
        </linearGradient>
      </defs>
      <rect width="200" height="140" fill={`url(#${id}-sky)`} />
      <circle cx="140" cy="70" r="24" fill={G.sun} />
      <circle cx="140" cy="70" r="34" fill={G.sun} opacity="0.25" />
      <path d="M0 96 Q50 62 100 88 T200 80 V140 H0Z" fill={G.leaf} />
      <path d="M0 118 Q70 90 140 112 T200 108 V140 H0Z" fill={G.forest} />
    </svg>
  );
}

/** Open book with a rising leaf: schooling + coaching. */
function Book({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={G.leaf} />
          <stop offset="1" stopColor={G.forest} />
        </linearGradient>
      </defs>
      <rect width="200" height="140" fill={`url(#${id}-bg)`} />
      <path d="M100 112 Q70 98 40 104 V60 Q70 54 100 68Z" fill="#fff" />
      <path d="M100 112 Q130 98 160 104 V60 Q130 54 100 68Z" fill={G.mint} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M50 ${72 + i * 9} Q72 ${68 + i * 9} 92 ${76 + i * 9}`} stroke={G.leaf} strokeWidth="2" fill="none" opacity="0.5" />
      ))}
      <path d="M100 66 C100 46 112 34 128 30 C126 46 116 58 100 66Z" fill={G.sun} />
      <path d="M100 66 C102 52 110 42 122 36" stroke={G.forest} strokeWidth="1.5" fill="none" />
    </svg>
  );
}

/** Atom orbit on deep green: NEET / JEE science. */
function Atom(_: { id: string }) {
  return (
    <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
      <rect width="200" height="140" fill={G.forest} />
      <circle cx="40" cy="30" r="40" fill={G.leaf} opacity="0.35" />
      <g transform="translate(100 70)" fill="none" stroke={G.mint} strokeWidth="2.2">
        <ellipse rx="44" ry="15" />
        <ellipse rx="44" ry="15" transform="rotate(60)" />
        <ellipse rx="44" ry="15" transform="rotate(-60)" />
      </g>
      <circle cx="100" cy="70" r="8" fill={G.sun} />
      <circle cx="144" cy="70" r="4" fill={G.sun} />
      <circle cx="78" cy="32" r="4" fill={G.gold} />
    </svg>
  );
}

/** Banyan-style tree on yellow: foundation years. */
function Tree({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={G.sun} />
          <stop offset="1" stopColor={G.gold} />
        </linearGradient>
      </defs>
      <rect width="200" height="140" fill={`url(#${id}-bg)`} />
      <rect y="116" width="200" height="24" fill={G.deep} />
      <path d="M94 118 C96 100 92 86 98 72 H104 C108 86 104 100 108 118Z" fill={G.forest} />
      <ellipse cx="100" cy="56" rx="54" ry="28" fill={G.leaf} />
      <ellipse cx="72" cy="62" rx="28" ry="18" fill={G.deep} />
      <ellipse cx="130" cy="60" rx="30" ry="18" fill={G.deep} />
      <ellipse cx="100" cy="44" rx="30" ry="18" fill={G.leaf} />
      <path d="M70 70 V112 M132 70 V112" stroke={G.forest} strokeWidth="2" />
    </svg>
  );
}

/** Test sheet with ticks: weekly NTA-pattern tests. */
function Tests({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={G.mint} />
          <stop offset="1" stopColor="#CFEBD5" />
        </linearGradient>
      </defs>
      <rect width="200" height="140" fill={`url(#${id}-bg)`} />
      <rect x="58" y="22" width="84" height="104" rx="8" fill="#fff" stroke={G.leaf} strokeWidth="2" transform="rotate(-6 100 74)" />
      <g transform="rotate(-6 100 74)">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <circle cx="74" cy={44 + i * 20} r="6" fill={i === 3 ? G.sun : G.leaf} />
            <path d={`M71 ${44 + i * 20} l2.5 2.5 l5 -5`} stroke="#fff" strokeWidth="1.8" fill="none" />
            <rect x="86" y={41 + i * 20} width="42" height="6" rx="3" fill={G.mint} />
          </g>
        ))}
      </g>
    </svg>
  );
}

const ART = [Sunrise, Book, Atom, Tree, Tests];
const TINTS = [G.leaf, G.deep, G.forest, G.gold, G.leaf];

const CARDS: DeckCard[] = HIND_GURU_SITE_DATA.prospectus2026.coursesOffered.slice(0, 5).map((c, i) => {
  const Art = ART[i % ART.length]!;
  const id = `fdc-${i}`;
  return { id, title: c.title, meta: c.timing, blurb: c.detail, tint: TINTS[i % TINTS.length]!, art: <Art id={id} /> };
});

export default function Demo() {
  return (
    <div className="flex min-h-full w-full flex-col items-center justify-center gap-10 overflow-hidden bg-[#F3FAF4] px-4 py-12 text-[#01202B]">
      <FanDeckCard cards={CARDS} theme="paper" label="Hind Guru 2026 batches" />
      <div className="w-full max-w-xl rounded-3xl bg-[#14532D] px-4 py-10">
        <FanDeckCard cards={CARDS} theme="night" label="Hind Guru 2026 batches (night)" />
      </div>
    </div>
  );
}
