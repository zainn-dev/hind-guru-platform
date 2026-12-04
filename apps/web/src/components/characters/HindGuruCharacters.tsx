"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Animated 2D Scholar Character ("Guru Buddy") — Custom interactive vector illustration
 * using #363C7A Hind Guru brand palette + gold (#FFD447) accents.
 */
export function Scholar2DCharacter({
  message = "Learn. Practice. Achieve!",
  className = "",
}: {
  message?: string;
  className?: string;
}) {
  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      {/* Animated Floating Speech Bubble */}
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.92 }}
        animate={{ opacity: 1, y: [0, -5, 0], scale: 1 }}
        transition={{
          y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 0.4 },
        }}
        className="mb-2 rounded-2xl px-4 py-2 text-xs font-semibold text-[#363C7A] glass-card border border-[#363C7A]/20 shadow-lg"
      >
        <span className="inline-block w-2 h-2 rounded-full bg-[#FFD447] mr-2 animate-pulse" />
        {message}
      </motion.div>

      {/* Main 2D SVG Character */}
      <motion.svg
        viewBox="0 0 260 280"
        className="w-56 h-60 md:w-64 md:h-72 drop-shadow-[0_18px_32px_rgba(54,60,122,0.28)]"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Hind Guru Academy 2D Scholar Character"
      >
        <defs>
          <linearGradient id="hgCape" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#363C7A" />
            <stop offset="100%" stopColor="#0879CE" />
          </linearGradient>
          <linearGradient id="hgGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFD447" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#159BEF" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Ambient Halo */}
        <circle cx="130" cy="145" r="102" fill="url(#hgGlow)" />

        {/* Orbiting Knowledge Atoms */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "130px 145px" }}
        >
          <circle cx="34" cy="115" r="6" fill="#FFD447" />
          <circle cx="226" cy="160" r="5" fill="#159BEF" />
          <circle cx="155" cy="36" r="4" fill="#363C7A" />
        </motion.g>

        {/* Ground Shadow */}
        <motion.ellipse
          cx="130"
          cy="262"
          rx="62"
          ry="10"
          fill="#363C7A"
          opacity="0.18"
          animate={{ rx: [62, 50, 62], opacity: [0.18, 0.11, 0.18] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Body / Royal Indigo Blazer */}
        <path
          d="M72 246 C72 184, 188 184, 188 246 Z"
          fill="url(#hgCape)"
          stroke="#FFFFFF"
          strokeWidth="3"
        />
        {/* Tie & Collar */}
        <polygon points="118,186 130,206 142,186" fill="#FFFFFF" />
        <polygon points="126,198 134,198 136,232 130,240 124,232" fill="#FFD447" />

        {/* Waving Left Arm */}
        <motion.g
          animate={{ rotate: [0, -14, 6, -12, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "78px 202px" }}
        >
          <path d="M78 202 C54 190, 44 166, 48 148" stroke="#363C7A" strokeWidth="16" strokeLinecap="round" fill="none" />
          <circle cx="48" cy="144" r="10" fill="#F9C9A5" />
        </motion.g>

        {/* Right Arm Holding Book */}
        <path d="M182 204 C202 210, 206 226, 194 234" stroke="#363C7A" strokeWidth="16" strokeLinecap="round" fill="none" />
        <rect x="164" y="212" width="46" height="32" rx="6" fill="#FFD447" stroke="#363C7A" strokeWidth="2.5" />
        <line x1="172" y1="222" x2="202" y2="222" stroke="#363C7A" strokeWidth="2" />
        <line x1="172" y1="230" x2="195" y2="230" stroke="#363C7A" strokeWidth="2" />

        {/* Neck & Head */}
        <rect x="118" y="156" width="24" height="24" rx="8" fill="#F2B990" />
        <circle cx="130" cy="122" r="46" fill="#F9C9A5" stroke="#363C7A" strokeWidth="2.5" />

        {/* Hair */}
        <path
          d="M84 114 C86 72, 174 72, 176 114 C162 94, 102 94, 84 114 Z"
          fill="#242856"
        />

        {/* Graduation Cap */}
        <polygon points="130,52 184,72 130,90 76,72" fill="#363C7A" stroke="#FFFFFF" strokeWidth="2" />
        <rect x="104" y="79" width="52" height="12" rx="4" fill="#242856" />
        <motion.g
          animate={{ rotate: [-5, 7, -5] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "176px 74px" }}
        >
          <line x1="176" y1="74" x2="176" y2="104" stroke="#FFD447" strokeWidth="3" />
          <circle cx="176" cy="107" r="4.5" fill="#FFD447" />
        </motion.g>

        {/* Smart Glasses */}
        <rect x="97" y="114" width="26" height="18" rx="6" fill="rgba(255,255,255,0.45)" stroke="#363C7A" strokeWidth="3" />
        <rect x="137" y="114" width="26" height="18" rx="6" fill="rgba(255,255,255,0.45)" stroke="#363C7A" strokeWidth="3" />
        <line x1="123" y1="122" x2="137" y2="122" stroke="#363C7A" strokeWidth="3" />

        {/* Blinking Eyes */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
          style={{ transformOrigin: "130px 123px" }}
        >
          <circle cx="110" cy="123" r="4.2" fill="#101828" />
          <circle cx="150" cy="123" r="4.2" fill="#101828" />
          <circle cx="111.5" cy="121.5" r="1.3" fill="#FFFFFF" />
          <circle cx="151.5" cy="121.5" r="1.3" fill="#FFFFFF" />
        </motion.g>

        {/* Smile & Rosy Cheeks */}
        <circle cx="96" cy="134" r="5" fill="#F48B8B" opacity="0.45" />
        <circle cx="164" cy="134" r="5" fill="#F48B8B" opacity="0.45" />
        <path d="M116 141 Q130 153 144 141" stroke="#363C7A" strokeWidth="3" strokeLinecap="round" fill="none" />
      </motion.svg>
    </div>
  );
}

/**
 * Animated 2D Guru AI Bot Character — Interactive Holographic Tutor Mascot
 */
export function GuruAi2DCharacter({ thinking = false }: { thinking?: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 180 180"
      className="w-28 h-28 md:w-36 md:h-36 drop-shadow-[0_12px_24px_rgba(54,60,122,0.3)]"
      animate={{ y: thinking ? [0, -8, 0] : [0, -5, 0] }}
      transition={{ duration: thinking ? 0.9 : 3, repeat: Infinity, ease: "easeInOut" }}
      aria-label="Guru AI 2D Bot Character"
    >
      <defs>
        <linearGradient id="aiBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#363C7A" />
          <stop offset="100%" stopColor="#159BEF" />
        </linearGradient>
      </defs>

      {/* Antenna Pulse */}
      <line x1="90" y1="22" x2="90" y2="42" stroke="#363C7A" strokeWidth="4" strokeLinecap="round" />
      <motion.circle
        cx="90"
        cy="18"
        r="8"
        fill="#FFD447"
        animate={{ scale: thinking ? [1, 1.45, 1] : [1, 1.18, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: thinking ? 0.6 : 2, repeat: Infinity }}
      />

      {/* Head Shell */}
      <rect x="34" y="42" width="112" height="84" rx="28" fill="url(#aiBody)" stroke="#FFFFFF" strokeWidth="3" />
      {/* Visor */}
      <rect x="48" y="58" width="84" height="44" rx="16" fill="#101828" />

      {/* Glowing Eyes */}
      <motion.g
        animate={{ scaleY: [1, 0.15, 1] }}
        transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 2.4 }}
        style={{ transformOrigin: "90px 78px" }}
      >
        <circle cx="72" cy="78" r="8" fill="#FFD447" />
        <circle cx="108" cy="78" r="8" fill="#FFD447" />
      </motion.g>

      {/* Voice Wave Smile */}
      <motion.path
        d="M72 93 Q90 101 108 93"
        stroke="#159BEF"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        animate={thinking ? { d: ["M72 93 Q90 103 108 93", "M72 95 Q90 88 108 95", "M72 93 Q90 103 108 93"] } : undefined}
        transition={{ duration: 0.6, repeat: Infinity }}
      />

      {/* Floating Side Ears / Headphones */}
      <rect x="22" y="66" width="12" height="34" rx="6" fill="#FFD447" stroke="#363C7A" strokeWidth="2" />
      <rect x="146" y="66" width="12" height="34" rx="6" fill="#FFD447" stroke="#363C7A" strokeWidth="2" />

      {/* Lower Torso Badge */}
      <rect x="58" y="132" width="64" height="32" rx="14" fill="#363C7A" stroke="#FFFFFF" strokeWidth="2.5" />
      <text x="90" y="153" textAnchor="middle" fill="#FFD447" fontSize="12" fontWeight="bold">
        GURU AI
      </text>
    </motion.svg>
  );
}

/**
 * Animated 2D Mentor Character — Chalkboard & Pointer
 */
export function Mentor2DCharacter() {
  return (
    <motion.svg
      viewBox="0 0 180 180"
      className="w-32 h-32 drop-shadow-[0_12px_24px_rgba(54,60,122,0.22)]"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      aria-label="Hind Guru 2D Faculty Mentor Character"
    >
      {/* Glass Chalkboard */}
      <rect x="16" y="20" width="105" height="72" rx="12" fill="#363C7A" stroke="#FFFFFF" strokeWidth="3" />
      <text x="30" y="46" fill="#FFD447" fontSize="11" fontWeight="bold">
        F = m·a
      </text>
      <text x="30" y="66" fill="#EAF5FF" fontSize="10">
        E = mc² • NEET / JEE
      </text>

      {/* Mentor Body */}
      <path d="M90 165 C90 120, 162 120, 162 165 Z" fill="#0879CE" stroke="#FFFFFF" strokeWidth="2.5" />
      <circle cx="126" cy="96" r="24" fill="#F9C9A5" stroke="#363C7A" strokeWidth="2" />
      <path d="M102 90 C105 68, 148 68, 150 90 Z" fill="#242856" />
      <circle cx="118" cy="96" r="2.8" fill="#101828" />
      <circle cx="134" cy="96" r="2.8" fill="#101828" />
      <path d="M119 107 Q126 113 133 107" stroke="#363C7A" strokeWidth="2.2" fill="none" strokeLinecap="round" />

      {/* Animated Pointer Stick */}
      <motion.line
        x1="100"
        y1="130"
        x2="64"
        y2="78"
        stroke="#FFD447"
        strokeWidth="4"
        strokeLinecap="round"
        animate={{ x2: [64, 72, 64], y2: [78, 66, 78] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.svg>
  );
}
