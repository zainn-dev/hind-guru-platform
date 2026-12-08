import React from "react";

/**
 * Yellow Hind Guru pencil drawn pointing down-left with its graphite tip at (0,0),
 * so a parent <g> can translate it and the tip lands exactly on the writing point.
 * Must be rendered inside an <svg>.
 */
export function PencilGlyph({ scale = 0.9 }: { scale?: number }) {
  return (
    <g transform={`rotate(-35) scale(${scale})`}>
      <polygon points="0,0 40,-12 40,12" fill="#F3D3A2" />
      <polygon points="0,0 14,-4.2 14,4.2" fill="#1F2937" />
      <rect x="40" y="-12" width="150" height="24" fill="#FFD447" />
      <rect x="40" y="-12" width="150" height="7" fill="#FFE58A" />
      <rect x="40" y="5" width="150" height="7" fill="#F2BE1A" />
      <text
        x="78"
        y="3.5"
        fontSize="9"
        fontWeight="800"
        letterSpacing="1.5"
        fill="#1E7330"
        style={{ fontFamily: "var(--font-poppins), system-ui, sans-serif" }}
      >
        HIND GURU
      </text>
      <rect x="190" y="-12" width="22" height="24" fill="#2E9E44" />
      <rect x="196" y="-12" width="3" height="24" fill="#1E7330" />
      <rect x="204" y="-12" width="3" height="24" fill="#1E7330" />
      <rect x="210" y="-12" width="24" height="24" rx="7" fill="#F08A9B" />
    </g>
  );
}
