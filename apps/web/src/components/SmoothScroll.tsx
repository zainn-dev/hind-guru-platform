"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Site-wide smooth (inertia) scrolling via Lenis for mouse wheels and trackpads.
 *
 * - Touch screens use native scrolling (smoothest there: compositor-driven, native momentum).
 * - Off when the visitor prefers reduced motion, and in the admin panel.
 * - Pauses while something locks the page (mobile menu, preloader, gallery lightbox set
 *   `overflow: hidden` on <html>/<body>), so the page doesn't move behind them.
 * - Scrollable boxes inside the page (chat widget, menus) still scroll on their own.
 *
 * Tweak the feel with `lerp` (lower = smoother/longer glide, higher = snappier).
 */
const OFF_ROUTES = ["/admin"];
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
    // Phones/tablets keep the browser's own scrolling: it runs off the main thread with native
    // momentum, so it never stutters while the page is busy (JS-driven touch scroll did).
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      autoRaf: true,
      anchors: { offset: HEADER_OFFSET },
      allowNestedScroll: true,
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
