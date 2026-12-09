"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Inter } from "next/font/google";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, EffectCards, Keyboard } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/effect-cards";
import "./StackedProfileDeck.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-spd-inter", display: "swap" });

export type DeckVariant = "theme" | "sky" | "cream" | "sage" | "olive" | "peach" | "rose" | "coral" | "seafoam" | "sand" | "lavender";

const VARIANT_BG: Record<DeckVariant, string> = {
  theme: "#DFF2E3",
  sky: "#ABE0F0",
  cream: "#F6EFBD",
  sage: "#94B088",
  olive: "#A4B465",
  peach: "#FCA470",
  rose: "#BD90A9",
  coral: "#E27878",
  seafoam: "#96B1AB",
  sand: "#BDA887",
  lavender: "#D3B1FF",
};

export interface StackedProfileCard {
  id: string;
  name: string;
  /** Shown after the name, e.g. "NEET 2024". */
  subtitle?: string;
  /** Main pill, e.g. "★ 706/720". */
  badge: string;
  /** Optional dashed pills. */
  tags?: string[];
  /** Small bold line above the button. */
  metric?: string;
  primaryLabel: string;
  secondaryLabel?: string;
  /** Used when no onPrimaryAction is given. */
  href?: string;
  /** Used when no onSecondaryAction is given. */
  secondaryHref?: string;
  variant?: DeckVariant;
  photo?: string;
  /** Cover the eye line with a bar in the card colour. */
  privacy?: boolean;
}

/** Open C-shaped ring (~285°, gap at 10–12 o'clock) with a small square and pointer in the gap. */
function RingArt() {
  return (
    <svg className="spd-art" viewBox="0 0 240 240" aria-hidden="true">
      <path d="M127.5 34.3 A86 86 0 1 1 39.2 90.6" fill="none" stroke="#2E9E44" strokeWidth="15" strokeLinecap="round" />
      <rect x="49.6" y="13.5" width="14" height="14" rx="1.5" fill="#1E7330" />
      <line x1="62" y1="28" x2="77" y2="52.5" stroke="#1E7330" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ProfileCard({
  card,
  active,
  onPrimaryAction,
  onSecondaryAction,
}: {
  card: StackedProfileCard;
  active: boolean;
  onPrimaryAction?: (card: StackedProfileCard) => void;
  onSecondaryAction?: (card: StackedProfileCard) => void;
}) {
  const bg = VARIANT_BG[card.variant ?? "theme"];
  const tab = active ? 0 : -1;
  const hasTags = !!card.tags?.length;

  return (
    <article className="spd-card" style={{ backgroundColor: bg }} aria-label={`${card.name}${card.subtitle ? `, ${card.subtitle}` : ""}`}>
      <div className="spd-top">
        <RingArt />
        <div className="spd-photo">
          {card.photo ? (
            <img src={card.photo} alt="" draggable={false} />
          ) : (
            <div className="spd-initial">{card.name.replace(/^(Mohd\.|Md\.)\s*/, "").charAt(0)}</div>
          )}
          {card.privacy && <div className="spd-privacy" style={{ backgroundColor: bg }} />}
        </div>
      </div>

      <div className="spd-body">
        <div className="spd-title">
          <span className="spd-name">{card.name}</span>
          {card.subtitle && <span className="spd-sub">, {card.subtitle}</span>}
        </div>

        <div className="spd-badges spd-inter">
          <span className={`spd-badge${hasTags ? " spd-badge--framed" : ""}`}>{card.badge}</span>
          {card.tags?.map((t) => (
            <span key={t} className="spd-tag">
              {t}
            </span>
          ))}
        </div>

        {card.metric && <div className="spd-metric spd-inter">{card.metric}</div>}

        {onPrimaryAction || !card.href ? (
          <button type="button" tabIndex={tab} className="spd-cta spd-inter" onClick={() => onPrimaryAction?.(card)}>
            {card.primaryLabel}
          </button>
        ) : (
          <Link href={card.href} tabIndex={tab} draggable={false} className="spd-cta spd-inter">
            {card.primaryLabel}
          </Link>
        )}

        {card.secondaryLabel &&
          (onSecondaryAction || !card.secondaryHref ? (
            <button type="button" tabIndex={tab} className="spd-link spd-inter" onClick={() => onSecondaryAction?.(card)}>
              {card.secondaryLabel}
            </button>
          ) : (
            <Link href={card.secondaryHref} tabIndex={tab} draggable={false} className="spd-link spd-inter">
              {card.secondaryLabel}
            </Link>
          ))}
      </div>
    </article>
  );
}

export function StackedProfileDeck({
  cards,
  onPrimaryAction,
  onSecondaryAction,
  initialSlide = 1,
  showControls = true,
  label = "Profiles",
}: {
  cards: StackedProfileCard[];
  onPrimaryAction?: (card: StackedProfileCard) => void;
  onSecondaryAction?: (card: StackedProfileCard) => void;
  initialSlide?: number;
  showControls?: boolean;
  label?: string;
}) {
  const start = Math.min(initialSlide, Math.max(cards.length - 1, 0));
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [active, setActive] = useState(start);
  // Phones: fan the back cards out less so they stay on screen.
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 480px)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <div className={`spd-wrap ${inter.variable}`}>
      <Swiper
        key={compact ? "compact" : "wide"}
        className="spd-swiper"
        modules={[EffectCards, Keyboard, A11y]}
        effect="cards"
        cardsEffect={compact ? { slideShadows: false, perSlideOffset: 5, perSlideRotate: 1.5 } : { slideShadows: false, perSlideOffset: 9, perSlideRotate: 3 }}
        grabCursor
        centeredSlides
        initialSlide={start}
        slidesPerView="auto"
        observer
        observeParents
        keyboard={{ enabled: true, onlyInViewport: true }}
        a11y={{ containerMessage: label, prevSlideMessage: "Previous card", nextSlideMessage: "Next card" }}
        onSwiper={setSwiper}
        onSlideChange={(s) => setActive(s.activeIndex)}
        aria-label={label}
      >
        {cards.map((card, i) => (
          <SwiperSlide key={card.id}>
            <ProfileCard card={card} active={i === active} onPrimaryAction={onPrimaryAction} onSecondaryAction={onSecondaryAction} />
          </SwiperSlide>
        ))}
      </Swiper>

      {showControls && cards.length > 1 && (
        <div className="spd-controls">
          <button
            type="button"
            onClick={() => swiper?.slidePrev()}
            disabled={active === 0}
            aria-label="Previous card"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#01202B] transition hover:border-[#01202B] disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="min-w-[64px] text-center text-[14px] tabular-nums text-slate-500" aria-live="polite">
            <span className="font-semibold text-[#01202B]">{String(active + 1).padStart(2, "0")}</span> / {String(cards.length).padStart(2, "0")}
          </div>
          <button
            type="button"
            onClick={() => swiper?.slideNext()}
            disabled={active === cards.length - 1}
            aria-label="Next card"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#01202B] text-white transition hover:bg-[#1B3540] disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
