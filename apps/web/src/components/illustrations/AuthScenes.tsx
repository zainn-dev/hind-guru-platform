import React from "react";

/**
 * Original flat 2D illustrations for the auth pages (Udemy-style).
 * All motion is CSS (`.dd-*` keyframes in globals.css) so it runs before hydration and
 * is switched off automatically for users who prefer reduced motion.
 */

const SKIN = "#E0A47A";
const SKIN_SHADE = "#C98258";
const HAIR = "#2B1D16";
const INK = "#01202B";

/** Login — a student at the study desk, waving hello. */
export function StudyDeskScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 310" className={className} role="img" aria-label="Illustration of a student studying at a desk and waving">
      {/* Backdrop */}
      <path d="M62 128 C52 62 136 28 212 36 C296 44 356 82 350 162 C344 244 270 282 188 276 C108 270 72 220 62 128 Z" fill="#DDF3E1" />
      <circle cx="322" cy="66" r="24" fill="#FFD447" className="dd-pulse" />
      <path d="M26 292 H374" stroke={INK} strokeOpacity="0.12" strokeWidth="3" strokeLinecap="round" />

      {/* Floating doodles */}
      <polygon className="dd-twinkle" style={{ animationDelay: "0.4s" }} fill="#FFD447" points="98,52 102,63 113,64 104,71 107,82 98,76 89,82 92,71 83,64 94,63" />
      <path className="dd-twinkle" fill="#2E9E44" d="M356 128 C357 136 359 138 367 139 C359 140 357 142 356 150 C355 142 353 140 345 139 C353 138 355 136 356 128 Z" />
      <path d="M30 104 C36 94 42 114 50 104 S 62 94 68 104" fill="none" stroke="#2E9E44" strokeWidth="3" strokeLinecap="round" />
      <g className="dd-plane">
        <path d="M150 40 L182 28 L173 56 L165 45 Z" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path d="M165 45 L182 28" stroke={INK} strokeWidth="2" />
        <path d="M146 52 C132 58 126 50 112 56" fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="3 5" strokeLinecap="round" />
      </g>

      {/* Plant */}
      <g className="dd-sway" style={{ transformOrigin: "50% 100%" }}>
        <path d="M66 248 C50 230 42 206 50 188 C62 206 68 226 66 248 Z" fill="#2E9E44" />
        <path d="M66 248 C70 222 84 204 100 198 C98 220 86 238 66 248 Z" fill="#47B749" />
        <path d="M66 248 C60 224 62 198 72 180 C82 202 76 228 66 248 Z" fill="#1E7330" />
      </g>
      <rect x="44" y="244" width="44" height="9" rx="3" fill="#C8644B" />
      <path d="M48 253 H84 L79 292 H53 Z" fill="#E07A5F" />

      {/* Chair */}
      <rect x="186" y="116" width="100" height="112" rx="28" fill="#1E7330" />

      {/* Student */}
      <g className="dd-breathe">
        <path d="M190 214 C190 170 206 154 236 154 C266 154 282 170 282 214 Z" fill="#FFD447" />
        <path d="M218 157 C222 170 250 170 254 157" fill="none" stroke="#E5B800" strokeWidth="4" strokeLinecap="round" />
        <path d="M227 165 L225 184 M245 165 L247 184" stroke="#E5B800" strokeWidth="3" strokeLinecap="round" />
        <rect x="228" y="138" width="16" height="22" rx="6" fill={SKIN_SHADE} />
        <circle cx="208" cy="118" r="6" fill={SKIN} />
        <circle cx="264" cy="118" r="6" fill={SKIN} />
        <circle cx="236" cy="116" r="28" fill={SKIN} />
        {/* curly hair */}
        <path d="M207 112 C204 86 226 74 244 77 C262 80 270 96 266 114 C258 100 246 96 236 98 C224 96 214 102 207 112 Z" fill={HAIR} />
        <circle cx="219" cy="92" r="9" fill={HAIR} />
        <circle cx="235" cy="84" r="10" fill={HAIR} />
        <circle cx="252" cy="88" r="9" fill={HAIR} />
        {/* glasses */}
        <circle cx="225" cy="120" r="8.5" fill="#FFFFFF" fillOpacity="0.35" stroke={INK} strokeWidth="2.2" />
        <circle cx="247" cy="120" r="8.5" fill="#FFFFFF" fillOpacity="0.35" stroke={INK} strokeWidth="2.2" />
        <path d="M233.5 120 H238.5" stroke={INK} strokeWidth="2.2" />
        <g className="dd-blink" style={{ transformOrigin: "50% 50%" }}>
          <circle cx="225" cy="121" r="2.8" fill={INK} />
          <circle cx="247" cy="121" r="2.8" fill={INK} />
        </g>
        <circle cx="216" cy="132" r="4" fill="#F28B82" opacity="0.55" />
        <circle cx="256" cy="132" r="4" fill="#F28B82" opacity="0.55" />
        <path d="M227 134 Q236 143 245 134" fill="none" stroke="#7A3E22" strokeWidth="2.6" strokeLinecap="round" />
        {/* typing arm */}
        <path d="M198 178 C184 192 184 204 196 206" fill="none" stroke="#FFD447" strokeWidth="15" strokeLinecap="round" />
        <circle cx="198" cy="205" r="7" fill={SKIN} />
        {/* waving arm */}
        <g className="dd-wave" style={{ transformOrigin: "12% 92%" }}>
          <path d="M274 178 C292 168 300 150 300 130" fill="none" stroke="#FFD447" strokeWidth="15" strokeLinecap="round" />
          <circle cx="300" cy="121" r="9.5" fill={SKIN} />
          <ellipse cx="291" cy="124" rx="3.5" ry="5.5" fill={SKIN} transform="rotate(-30 291 124)" />
        </g>
      </g>

      {/* Desk */}
      <ellipse cx="245" cy="293" rx="122" ry="6" fill={INK} opacity="0.07" />
      <rect x="138" y="218" width="9" height="74" rx="3" fill="#0F5132" />
      <rect x="342" y="218" width="9" height="74" rx="3" fill="#0F5132" />
      <rect x="118" y="207" width="252" height="13" rx="6" fill="#14532D" />

      {/* Laptop (back side) */}
      <rect x="200" y="150" width="92" height="57" rx="7" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
      <rect x="192" y="203" width="108" height="6" rx="3" fill="#CBD5E1" />
      <circle cx="246" cy="178" r="10" fill="#2E9E44" />
      <path d="M241 182 C241 174 247 170 252 170 C252 177 248 182 241 182 Z" fill="#FFFFFF" />

      {/* Books */}
      <rect x="128" y="193" width="54" height="14" rx="3" fill="#2E9E44" />
      <rect x="133" y="181" width="46" height="12" rx="3" fill="#F87171" />
      <rect x="127" y="170" width="50" height="11" rx="3" fill="#60A5FA" />
      <path d="M136 199 H172 M140 186 H170 M134 175 H168" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />

      {/* Mug with steam */}
      <rect x="316" y="185" width="22" height="22" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <path d="M338 190 C347 190 347 203 338 203" fill="none" stroke={INK} strokeWidth="2" />
      <path className="dd-steam" d="M322 178 C318 170 328 166 324 158" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
      <path className="dd-steam" style={{ animationDelay: "0.9s" }} d="M332 178 C328 170 338 166 334 158" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const CONFETTI = [
  { x: 52, c: "#FFD447", d: 0 },
  { x: 86, c: "#2E9E44", d: 1.1 },
  { x: 120, c: "#F87171", d: 0.5 },
  { x: 158, c: "#60A5FA", d: 1.7 },
  { x: 196, c: "#FFD447", d: 0.8 },
  { x: 226, c: "#A78BFA", d: 2.2 },
  { x: 262, c: "#2E9E44", d: 0.3 },
  { x: 296, c: "#F87171", d: 1.4 },
  { x: 330, c: "#FFD447", d: 2.6 },
  { x: 364, c: "#60A5FA", d: 0.9 },
];

const BOOK_COLORS = ["#2E9E44", "#60A5FA", "#FFD447", "#F87171", "#A78BFA", "#1E7330"];

function BookStack({ x, w, count }: { x: number; w: number; count: number }) {
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const y = 272 - i * 20;
        const inset = i % 2 === 0 ? 0 : 3;
        return (
          <g key={i}>
            <rect x={x + inset} y={y} width={w - inset * 2} height="20" rx="3" fill={BOOK_COLORS[(i + x) % BOOK_COLORS.length]} />
            <rect x={x + inset + 8} y={y + 6} width={w - inset * 2 - 16} height="3" rx="1.5" fill="#FFFFFF" opacity="0.55" />
          </g>
        );
      })}
    </g>
  );
}

/** Register — a student climbing a staircase of books and celebrating at the top. */
export function ClimbScene({ className = "" }: { className?: string }) {
  const GIRL_SKIN = "#F1B98C";
  return (
    <svg viewBox="0 0 400 310" className={className} role="img" aria-label="Illustration of a student celebrating on top of a staircase of books">
      {/* Backdrop */}
      <path d="M58 140 C46 70 124 26 206 32 C292 38 360 86 352 170 C344 250 266 286 182 280 C100 274 70 214 58 140 Z" fill="#FFF3C4" />
      <circle cx="96" cy="78" r="30" fill="#DDF3E1" />
      <path d="M22 292 H378" stroke={INK} strokeOpacity="0.12" strokeWidth="3" strokeLinecap="round" />

      {/* Confetti */}
      {CONFETTI.map((p, i) => (
        <rect
          key={i}
          className="dd-confetti"
          style={{ animationDelay: `${p.d}s` }}
          x={p.x}
          y="-6"
          width={i % 3 === 0 ? 6 : 8}
          height={i % 3 === 0 ? 6 : 4}
          rx="1.5"
          fill={p.c}
        />
      ))}

      {/* Doodles */}
      <polygon className="dd-twinkle" fill="#2E9E44" points="56,182 60,193 71,194 62,201 65,212 56,206 47,212 50,201 41,194 52,193" />
      <path className="dd-twinkle" style={{ animationDelay: "0.7s" }} fill="#FFD447" d="M178 58 C179 66 181 68 189 69 C181 70 179 72 178 80 C177 72 175 70 167 69 C175 68 177 66 178 58 Z" />
      <path d="M118 140 C126 120 146 112 162 118" fill="none" stroke={INK} strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 6" />
      <path d="M156 112 L164 118 L157 125" fill="none" stroke={INK} strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Staircase of books */}
      <BookStack x={62} w={88} count={2} />
      <BookStack x={150} w={88} count={4} />
      <BookStack x={238} w={92} count={6} />

      {/* Trophy on the middle step */}
      <g className="dd-float-sm">
        <path d="M180 186 H208 V194 C208 204 200 210 194 210 C188 210 180 204 180 194 Z" fill="#FFD447" stroke="#E5B800" strokeWidth="2" />
        <path d="M180 190 C172 190 172 200 181 201 M208 190 C216 190 216 200 207 201" fill="none" stroke="#E5B800" strokeWidth="2.5" />
        <rect x="191" y="209" width="6" height="2" fill="#E5B800" />
      </g>

      {/* Flag at the top */}
      <path d="M322 172 V64" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path className="dd-flag" style={{ transformOrigin: "0% 50%" }} d="M323 66 C338 60 350 72 366 66 V94 C350 100 338 88 323 94 Z" fill="#2E9E44" />
      <text x="336" y="85" fontSize="12" fontWeight="800" fill="#FFD447" fontFamily="var(--font-poppins), sans-serif">HG</text>

      {/* Celebrating student */}
      <ellipse className="dd-shadow" style={{ transformOrigin: "50% 50%" }} cx="276" cy="173" rx="22" ry="3.5" fill={INK} opacity="0.15" />
      <g className="dd-jump">
        <rect x="265" y="144" width="9" height="26" rx="4" fill="#1E293B" />
        <rect x="279" y="144" width="9" height="26" rx="4" fill="#1E293B" />
        <ellipse cx="268" cy="171" rx="7.5" ry="4" fill={INK} />
        <ellipse cx="285" cy="171" rx="7.5" ry="4" fill={INK} />
        <path d="M256 150 C256 118 265 106 276 106 C287 106 296 118 296 150 Z" fill="#2E9E44" />
        <path d="M268 108 L276 122 L284 108" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
        {/* arms up */}
        <g className="dd-cheer" style={{ transformOrigin: "100% 100%" }}>
          <path d="M262 116 C252 104 248 92 246 80" fill="none" stroke="#2E9E44" strokeWidth="10" strokeLinecap="round" />
          <circle cx="246" cy="75" r="6.5" fill={GIRL_SKIN} />
        </g>
        <g className="dd-cheer" style={{ transformOrigin: "0% 100%", animationDelay: "0.2s" }}>
          <path d="M290 116 C300 104 304 92 306 80" fill="none" stroke="#2E9E44" strokeWidth="10" strokeLinecap="round" />
          <circle cx="306" cy="75" r="6.5" fill={GIRL_SKIN} />
        </g>
        <rect x="271" y="96" width="10" height="13" rx="4" fill="#D99A6C" />
        {/* ponytail */}
        <path className="dd-pony" style={{ transformOrigin: "0% 0%" }} d="M290 80 C305 82 310 98 301 110 C299 99 295 92 288 89 Z" fill={HAIR} />
        <circle cx="276" cy="86" r="17" fill={GIRL_SKIN} />
        <path d="M259 86 C257 68 295 66 293 86 C287 77 267 77 259 86 Z" fill={HAIR} />
        {/* graduation cap */}
        <path d="M276 56 L302 66 L276 76 L250 66 Z" fill={INK} />
        <rect x="264" y="70" width="24" height="8" rx="2" fill={INK} />
        <g className="dd-tassel" style={{ transformOrigin: "50% 0%" }}>
          <path d="M302 66 V82" stroke="#FFD447" strokeWidth="2" />
          <circle cx="302" cy="84" r="3" fill="#FFD447" />
        </g>
        {/* happy face */}
        <path d="M266 88 Q269.5 84 273 88 M279 88 Q282.5 84 286 88" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M270 94 Q276 102 282 94 Z" fill="#7A3E22" />
        <circle cx="264" cy="94" r="3.5" fill="#F28B82" opacity="0.55" />
        <circle cx="288" cy="94" r="3.5" fill="#F28B82" opacity="0.55" />
      </g>

      {/* Plant */}
      <g className="dd-sway" style={{ transformOrigin: "50% 100%", animationDelay: "0.6s" }}>
        <path d="M362 262 C350 248 346 230 352 216 C362 230 366 246 362 262 Z" fill="#2E9E44" />
        <path d="M362 262 C366 242 376 230 388 226 C386 244 376 256 362 262 Z" fill="#47B749" />
      </g>
      <path d="M348 262 H376 L372 292 H352 Z" fill="#E07A5F" />
    </svg>
  );
}
