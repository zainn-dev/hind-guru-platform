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
 * A stack of cards that behaves like a hand of them. Rest, and it's a tidy
 * pile with the top card showing. Reach for it and the cards fan out in an
 * arc so you can see them all; the one you're over lifts. Pick one and it
 * comes up out of the hand and tucks in on top, while the old top card
 * slides to the back. Swipe or use the arrow keys to deal through them.
 *
 * On phones/tablets (no hover) the fan is replaced by a plain swipeable stack: the top card
 * follows your finger and is thrown off to the back; the card underneath grows into place.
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
  const [open, setOpen] = useState(false);
  const [over, setOver] = useState<string | null>(null);
  const [lifting, setLifting] = useState<string | null>(null);
  const swipe = useRef<{ x: number; t: number } | null>(null);
  const handRef = useRef<HTMLDivElement>(null);
  // touch drag of the top card (phones/tablets)
  const drag = useRef<{ x: number; y: number; t: number; on: boolean } | null>(null);
  const flinging = useRef(false);
  const justDragged = useRef(false);
  const timers = useRef<number[]>([]);
  const byId = new Map(cards.map((c) => [c.id, c]));
  const n = cards.length;
  const reduced = () =>
    motion === "reduced" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Bring a card to the top: it lifts clear of the hand first, then tucks in. */
  const toTop = (id: string | undefined) => {
    if (!id || order[0] === id || lifting) return;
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
  /** Phones/tablets get a simple swipeable stack instead of the hover fan. */
  const touchUi = () => matchMedia("(hover: none), (pointer: coarse)").matches;

  /** Move the top card with the finger (dx in px); `live` turns transitions off while dragging. */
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
    setDrag(dir * w * 1.25, false);
    timers.current.push(
      window.setTimeout(() => {
        toBack();
        setDrag(0, false);
        flinging.current = false;
      }, 280),
    );
  };

  const deal = (dir: 1 | -1) => {
    if (dir === 1 && touchUi()) return fling(-1);
    toTop(dir === 1 ? order[1] : order[n - 1]);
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
      data-open={open || undefined}
      aria-label={label}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") setOpen(true);
      }}
      onPointerLeave={() => {
        setOpen(false);
        setOver(null);
      }}
      onFocus={() => {
        if (!touchUi()) setOpen(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={onKey}
    >
      <div
        ref={handRef}
        className="fd__hand"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") {
            swipe.current = { x: e.clientX, t: e.timeStamp };
            return;
          }
          if (!e.isPrimary || flinging.current) return;
          drag.current = { x: e.clientX, y: e.clientY, t: e.timeStamp, on: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || e.pointerType === "mouse") return;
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
          if (d) {
            if (!d.on) return;
            justDragged.current = true;
            window.setTimeout(() => (justDragged.current = false), 80);
            const dx = e.clientX - d.x;
            const v = Math.abs(dx) / Math.max(1, e.timeStamp - d.t);
            if (Math.abs(dx) > 80 || (Math.abs(dx) > 30 && v > 0.5)) fling(dx < 0 ? -1 : 1);
            else setDrag(0, false);
            return;
          }
          if (e.pointerType !== "mouse") return;
          const s = swipe.current;
          swipe.current = null;
          if (!s) return;
          const dx = e.clientX - s.x;
          if (Math.abs(dx) > 40 && e.timeStamp - s.t < 600)
            deal(dx < 0 ? 1 : -1);
        }}
      >
        {cards.map((c) => {
          const i = order.indexOf(c.id);
          // In the fan, cards spread on an arc by their place in the pile; at rest they sit in a loose stack.
          // Top card on the right, deeper cards fanning to the left, so each one's left corner and title show.
          const f = n > 1 ? 0.5 - i / (n - 1) : 0;
          const lift = lifting === c.id;
          const style = {
            ["--i" as string]: i,
            ["--f" as string]: f,
            ["--r" as string]: `${(i % 2 ? -1 : 1) * i * 1.5}deg`,
            // touch stack: cards behind peek out alternately right / left, further each pair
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
              data-deep={i >= 3 || undefined}
              data-far={i >= 5 || undefined}
              data-over={over === c.id || undefined}
              data-lift={lift || undefined}
              style={{ ...style, ["--tint" as string]: c.tint }}
              onPointerEnter={() => setOver(c.id)}
              onPointerLeave={() => setOver((o) => (o === c.id ? null : o))}
              onClick={() => {
                if (justDragged.current) return;
                // on touch a tap on the top card deals the next one
                if (top && touchUi()) fling(-1);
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
