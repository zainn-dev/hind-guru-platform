import React from "react";

/**
 * Highlighted keyword inside a heading — brand green text with a hand-drawn yellow
 * stroke underneath (the "Inspired <results>" treatment used on vedantu.com).
 */
export function Mark({ children, tone = "green" }: { children: React.ReactNode; tone?: "green" | "yellow" }) {
  return (
    <span className={`relative inline-block whitespace-nowrap ${tone === "yellow" ? "text-[#FFD447]" : "text-[#2E9E44]"}`}>
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 -bottom-[0.32em] h-[0.42em] w-full"
      >
        <path
          d="M3 10.5C38 5.5 92 3 197 4.5"
          fill="none"
          stroke="#FFD447"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M18 12.5C70 9 120 8 170 9" fill="none" stroke="#FFD447" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      </svg>
    </span>
  );
}
