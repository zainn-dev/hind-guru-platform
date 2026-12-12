"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import "./fan-deck-card.css";

/**
 * Fan Deck
 * A neat pile of cards (the ones behind peek out left / right). The top card stays in place
 * and is swiped sideways: drag it with the finger or the mouse, click / tap it, or use the
 * arrows / arrow keys. It is thrown off to the side and slides to the back, while the card
 * underneath grows into place. "Previous" slides the bottom card in from the left.
 * Nothing ever lifts upward, so the deck never covers the header.
 *
 * Styles live in fan-deck-card.css (`.fd*`), themed in the Hind Guru greens.
 */

export type DeckCard = {
  id: string;
  title: string;
  meta: string;
  blurb: string;
  art: ReactNode;
  tint: string;
};
type Props = {
  cards: DeckCard[];
  label?: string;
  theme?: "paper" | "night";
  motion?: "full" | "reduced";
  /** Optional actions for the card on top (links can't live inside the card button). */
  action?: (card: DeckCard) => ReactNode;
  className?: string;
};

export function FanDeckCard({
  cards,
  label = "Weekend itineraries",
  theme = "paper",
  motion = "full",
  action,
  className = "",
}: Props) {
  const [order, setOrder] = useState(cards.map((c) => c.id)); // order[0] is on top
  const [lifting, setLifting] = useState<string | null>(null);
  const handRef = useRef<HTMLDivElement>(null);
  // drag of the top card (finger or mouse)
  const drag = useRef<{ x: number; y: number; t: number; on: boolean } | null>(null);
  const flinging = useRef(false);
  const justDragged = useRef(false);
  const timers = useRef<number[]>([]);
  const byId = new Map(cards.map((c) => [c.id, c]));
  const n = cards.length;
  const reduced = () =>
    motion === "reduced" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Bring a card to the top: it slides in from the left, then tucks in on top. */
  const toTop = (id: string | undefined) => {
    if (!id || order[0] === id || lifting || flinging.current) return;
    if (reduced()) {
      setOrder((o) => [id, ...o.filter((x) => x !== id)]);
      return;
    }
    setLifting(id);
    timers.current.push(
      window.setTimeout(
        () => setOrder((o) => [id, ...o.filter((x) => x !== id)]),
        230,
      ),
    );
    timers.current.push(window.setTimeout(() => setLifting(null), 560));
  };

  /** Move the top card sideways (dx in px); `live` turns transitions off while dragging. */
  const setDrag = (dx: number, live: boolean) => {
    const h = handRef.current;
    if (!h) return;
    h.style.setProperty("--dx", `${dx}px`);
    h.style.setProperty("--rot", `${Math.max(-14, Math.min(14, dx / 18))}deg`);
    h.style.setProperty("--p", `${Math.min(Math.abs(dx) / 140, 1)}`);
    if (live) h.setAttribute("data-drag", "");
    else h.removeAttribute("data-drag");
  };

  /** Throw the top card off to one side; it then slides to the back of the pile. */
  const fling = (dir: 1 | -1) => {
    if (flinging.current || lifting || n < 2) return;
    const toBack = () => setOrder((o) => [...o.slice(1), o[0]!]);
    if (reduced()) {
      toBack();
      setDrag(0, false);
      return;
    }
    flinging.current = true;
    const w = handRef.current?.querySelector<HTMLElement>(".fd__card")?.offsetWidth ?? 280;
    setDrag(dir * w * 0.95, false);
    timers.current.push(
      window.setTimeout(() => {
        toBack();
        setDrag(0, false);
        flinging.current = false;
      }, 280),
    );
  };

  const deal = (dir: 1 | -1) => {
    if (dir === 1) fling(-1);
    else toTop(order[n - 1]);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      deal(1);
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      deal(-1);
    }
  };

  const topCard = byId.get(order[0]!);

  return (
    <section
      className={`fd fd--${theme} ${className}`}
      data-motion={motion}
      aria-label={label}
      onKeyDown={onKey}
    >
      <div
        ref={handRef}
        className="fd__hand"
        onPointerDown={(e) => {
          if (!e.isPrimary || flinging.current) return;
          if (e.pointerType === "mouse" && e.button !== 0) return;
          drag.current = { x: e.clientX, y: e.clientY, t: e.timeStamp, on: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          const dy = e.clientY - d.y;
          if (!d.on) {
            if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
              drag.current = null; // vertical: let the page scroll
              return;
            }
            if (Math.abs(dx) < 8) return;
            d.on = true;
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {}
          }
          setDrag(dx, true);
        }}
        onPointerCancel={() => {
          if (drag.current?.on) setDrag(0, false);
          drag.current = null;
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          drag.current = null;
          if (!d || !d.on) return;
          justDragged.current = true;
          window.setTimeout(() => (justDragged.current = false), 80);
          const dx = e.clientX - d.x;
          const v = Math.abs(dx) / Math.max(1, e.timeStamp - d.t);
          if (Math.abs(dx) > 80 || (Math.abs(dx) > 30 && v > 0.5)) fling(dx < 0 ? -1 : 1);
          else setDrag(0, false);
        }}
        onDragStart={(e) => e.preventDefault()}
      >
        {cards.map((c) => {
          const i = order.indexOf(c.id);
          const lift = lifting === c.id;
          const style = {
            ["--i" as string]: i,
            // cards behind peek out alternately right / left, further each pair
            ["--side" as string]: i === 0 ? 0 : i % 2 ? 1 : -1,
            ["--k" as string]: Math.ceil(i / 2),
            zIndex: lift ? 100 : n - i,
          } as CSSProperties;
          const top = i === 0;
          const next = i === 1;
          return (
            <button
              key={c.id}
              type="button"
              className="fd__card"
              data-top={top || undefined}
              data-next={next || undefined}
              data-far={i >= 5 || undefined}
              data-lift={lift || undefined}
              style={{ ...style, ["--tint" as string]: c.tint }}
              onClick={() => {
                if (justDragged.current) return;
                // a click / tap on the top card deals the next one
                if (top) fling(-1);
                else toTop(c.id);
              }}
              aria-current={top || undefined}
              aria-label={
                top
                  ? `${c.title}, ${c.meta}. On top.`
                  : `Bring ${c.title} to the top`
              }
              tabIndex={top ? 0 : -1}
            >
              <span className="fd__art" aria-hidden="true">
                {c.art}
              </span>
              <span className="fd__body">
                <span className="fd__meta">{c.meta}</span>
                <span className="fd__title">{c.title}</span>
                <span className="fd__blurb">{c.blurb}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="fd__ctl">
        <button
          type="button"
          onClick={() => deal(-1)}
          aria-label="Previous card"
        >
          ←
        </button>
        <span aria-live="polite">
          {topCard?.title} ·{" "}
          {cards.findIndex((c) => c.id === order[0]) + 1} of {n}
        </span>
        <button type="button" onClick={() => deal(1)} aria-label="Next card">
          →
        </button>
      </div>
      {action && topCard ? <div className="fd__action">{action(topCard)}</div> : null}
    </section>
  );
}

export default FanDeckCard;
