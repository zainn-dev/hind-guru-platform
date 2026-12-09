"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Site-wide smooth (inertia) scrolling via Lenis, for mouse wheels, trackpads and touch screens.
 *
 * - On phones (syncTouch) the page follows the finger and glides to a soft stop.
 *   Sideways swipes are left alone so carousels, the toppers deck and the marquee still swipe.
 * - Off when the visitor prefers reduced motion, and in the admin panel.
 * - Pauses while something locks the page (mobile menu, preloader, gallery lightbox set
 *   `overflow: hidden` on <html>/<body>), so the page doesn't move behind them.
 * - Scrollable boxes inside the page (chat widget, menus) still scroll on their own.
 *
 * Tweak the feel with `lerp` (lower = smoother/longer glide, higher = snappier); on touch,
 * `GLIDE_MS` (longer fling) and `TOUCH_LERP` (lower = softer stop).
 */
const OFF_ROUTES = ["/admin"];
// Touch glide after the finger lifts: distance = finger speed × GLIDE_MS (capped), eased by TOUCH_LERP.
const GLIDE_MS = 420;
const MAX_GLIDE = 2400;
const TOUCH_LERP = 0.07;
const HEADER_OFFSET = -108; // fixed notice strip + navbar, same as scroll-padding-top in globals.css

export function SmoothScroll() {
  const pathname = usePathname();
  const off = OFF_ROUTES.some((p) => pathname?.startsWith(p));
  const lenisRef = useRef<Lenis | null>(null);

  // A new page starts fresh: drop any glide still running from the previous one.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis && !lenis.isStopped) {
      lenis.stop();
      lenis.start();
    }
  }, [pathname]);

  useEffect(() => {
    if (off) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const samples: { t: number; y: number }[] = []; // recent page positions while a finger drags
    const lenis: Lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: HEADER_OFFSET },
      allowNestedScroll: true,
      syncTouch: true,
      virtualScroll: ({ deltaX, deltaY, event }) => {
        if (!event.type.includes("touch")) return true;
        if (event.type === "touchstart") {
          samples.length = 0;
          return true;
        }
        if (event.type === "touchmove") {
          // mostly-sideways gestures go to the page natively (carousels, swipe deck, marquee)
          if (Math.abs(deltaX) > Math.abs(deltaY)) return false;
          samples.push({ t: performance.now(), y: window.scrollY });
          if (samples.length > 10) samples.shift();
          return true;
        }
        // touchend: Lenis 1.3 loses the finger speed here, so glide on from our own samples.
        // Measured from the page itself, so a swipe inside a scrolling box never flings the page.
        const now = performance.now();
        const b = samples[samples.length - 1];
        // speed over roughly the last 100ms of the drag (at least the last two samples)
        let a = samples[0];
        for (let i = samples.length - 2; i >= 0; i--) {
          a = samples[i];
          if (b && a && b.t - a.t >= 100) break;
        }
        samples.length = 0;
        if (a && b && a !== b && now - b.t < 120 && !lenis.isStopped) {
          const v = (b.y - a.y) / Math.max(16, b.t - a.t); // px per ms
          if (Math.abs(v) > 0.2) {
            const dist = Math.max(-MAX_GLIDE, Math.min(MAX_GLIDE, v * GLIDE_MS));
            lenis.scrollTo(window.scrollY + dist, { lerp: TOUCH_LERP });
          }
        }
        return false;
      },
    });
    lenisRef.current = lenis;

    const root = document.documentElement;
    const body = document.body;
    const syncLock = () => {
      const locked = root.style.overflow === "hidden" || body.style.overflow === "hidden";
      if (locked && !lenis.isStopped) lenis.stop();
      else if (!locked && lenis.isStopped) lenis.start();
    };
    syncLock();
    const mo = new MutationObserver(syncLock);
    mo.observe(root, { attributes: true, attributeFilter: ["style"] });
    mo.observe(body, { attributes: true, attributeFilter: ["style"] });

    // Clicking a link to another page while still gliding: kill the glide before Next scrolls
    // the new page to the top, otherwise it keeps sliding down the new page.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.origin !== location.origin) return;
      if (a.pathname === location.pathname && a.hash) return; // same-page anchor: Lenis handles it
      if (!lenis.isStopped) {
        lenis.stop();
        lenis.start();
      }
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      mo.disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [off]);

  return null;
}
