"use client";

import { useEffect, useState } from "react";
import AmourSunrisePreloader from "./ui/amour-sunrise-preloader";
import { HIND_GURU_PALETTE } from "./ui/amour-sunrise-preloader-demo";

/**
 * Brand intro shown on every full page load: the Amour Sunrise poster in Hind Guru colours.
 * "HIND GURU" is written over a rising green sun, the count turns into a heart, then the sun
 * swells and fades away to reveal the page.
 *
 * Tweak: `durationMs` (how long the writing takes), `holdMs` (how long the heart stays).
 * Click / tap / Enter speeds it up.
 */
export function Preloader() {
  const [phase, setPhase] = useState<"show" | "exit" | "done">("show");

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase !== "show") document.documentElement.style.overflow = "";
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div id="hg-preloader" className={`hg-amr fixed inset-0 z-[1000]${phase === "exit" ? " is-exit" : ""}`}>
      <AmourSunrisePreloader
        word="HIND GURU"
        caption="Learn. Practice. Achieve."
        palette={HIND_GURU_PALETTE}
        fontFamily='var(--font-poppins), "Poppins", system-ui, sans-serif'
        fan={0.8}
        inset={0.1}
        weight={0.95}
        height="100svh"
        durationMs={2600}
        holdMs={700}
        onLift={() => setPhase("exit")}
        onComplete={() => setPhase("done")}
      />
    </div>
  );
}
