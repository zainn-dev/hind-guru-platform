"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Site-wide custom mouse cursor: a small brand-green dot that sits exactly on the pointer and a
 * ring that trails it smoothly.
 *
 * - Over links/buttons the ring grows and fills softly, and the dot hides.
 * - Pressing the mouse squeezes the ring.
 * - On dark areas (the footer, or anything with data-cursor="light") it turns brand yellow.
 * - Text fields keep the normal I-beam cursor so typing feels natural.
 * - Only for a real mouse/trackpad: touch screens and /admin keep the normal cursor.
 *
 * Tweak: `RING_EASE` (lower = lazier ring), the sizes/colours in `.hg-cursor*` in globals.css.
 */
const RING_EASE = 0.18;
const OFF_ROUTES = ["/admin"];
const INTERACTIVE = 'a[href], button, [role="button"], summary, label[for], select, input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"], [data-cursor="hover"]';
const TEXT = 'input:not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';
const DARK = 'footer, [data-cursor="light"]';

export function CustomCursor() {
  const pathname = usePathname();
  const off = OFF_ROUTES.some((p) => pathname?.startsWith(p));
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (off) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const root = document.documentElement;
    root.classList.add("hg-cursor-on");

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    let seen = false;

    const place = () => {
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    };
    const tick = () => {
      const k = reduced.matches ? 1 : RING_EASE;
      rx += (mx - rx) * k;
      ry += (my - ry) * k;
      place();
      raf = Math.abs(mx - rx) + Math.abs(my - ry) > 0.1 ? requestAnimationFrame(tick) : 0;
    };

    const setState = (target: Element | null) => {
      const el = target instanceof Element ? target : null;
      const text = !!el?.closest(TEXT);
      const hover = !text && !!el?.closest(INTERACTIVE);
      const dark = !!el?.closest(DARK);
      for (const n of [dot, ring]) {
        n.classList.toggle("is-hover", hover);
        n.classList.toggle("is-text", text);
        n.classList.toggle("is-dark", dark);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!seen) {
        // first move: start the ring on the pointer instead of flying in from the corner
        seen = true;
        rx = mx;
        ry = my;
        dot.classList.add("is-visible");
        ring.classList.add("is-visible");
      }
      setState(e.target as Element);
      place();
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");
    const onLeave = () => {
      seen = false;
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
    };
    // after scrolling (wheel / smooth scroll) a different element sits under the pointer
    let scrollRaf = 0;
    const onScroll = () => {
      if (!seen || scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        setState(document.elementFromPoint(mx, my));
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(scrollRaf);
      root.classList.remove("hg-cursor-on");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [off]);

  if (off) return null;
  return (
    <>
      <div ref={ringRef} className="hg-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="hg-cursor-dot" aria-hidden="true" />
    </>
  );
}
