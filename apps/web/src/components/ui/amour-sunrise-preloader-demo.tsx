"use client"

import AmourSunrisePreloader, { type AmourPalette } from "@/components/ui/amour-sunrise-preloader"

/** Hind Guru theme: logo greens with the brand yellow inside the sun. */
export const HIND_GURU_PALETTE: AmourPalette = {
  paper: "#F3FAF4", // soft mint paper (site's #ECF8EE family)
  ink: "#14532D", // deep logo green for the letters
  sun: "#2E9E44", // primary brand green
  core: "#1E7330", // darker green at the sun's heart
  glow: "#FFD447", // brand yellow for the count, heart and caption
}

export default function Demo() {
  return (
    <AmourSunrisePreloader
      loop
      word="HIND GURU"
      caption="Learn. Practice. Achieve."
      palette={HIND_GURU_PALETTE}
      fontFamily='var(--font-poppins), "Poppins", system-ui, sans-serif'
      // nine characters: wider side margins so the leaning H and U stay on screen
      fan={0.8}
      inset={0.1}
      weight={0.95}
      // fit under the site header (≈96px); phones: no tall empty band above the poster
      height="min(calc(100svh - 96px), 170vw)"
    />
  )
}
