import { Star } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee-01-utils/marquee";
import { cn } from "@/lib/utils";

/**
 * Testimonial marquee: two rows of review cards scrolling in opposite directions,
 * pausing on hover, fading out at the edges. Styled in the Hind Guru greens.
 * Pass real reviews in; nothing is hard-coded here.
 */

export type MarqueeReview = {
  key: string;
  name: string;
  /** Second line under the name: "Parent", "Student", "2 weeks ago"… */
  username: string;
  body: string;
  rating?: number;
  profile?: string;
};

function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={cn("h-3.5 w-3.5", i <= Math.round(n) ? "fill-[#F5B301] text-[#F5B301]" : "fill-slate-200 text-slate-200")}
        />
      ))}
    </span>
  );
}

export const ReviewCard = ({ profile, name, username, body, rating }: Omit<MarqueeReview, "key">) => {
  return (
    <Card className="relative h-full w-72 cursor-default overflow-hidden border-border bg-card p-4 shadow-none transition-colors duration-300 hover:border-[#2E9E44] hover:bg-muted sm:w-80">
      {/* brand quote mark */}
      <span aria-hidden className="pointer-events-none absolute right-3 top-1 select-none text-5xl font-extrabold leading-none text-[#ECF8EE]">
        &rdquo;
      </span>
      <CardContent className="relative flex flex-col gap-2.5 p-0">
        <div className="flex flex-row items-center gap-2.5">
          {profile ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="h-9 w-9 rounded-full object-cover" width="36" height="36" alt="" src={profile} referrerPolicy="no-referrer" />
          ) : (
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#1E7330] text-sm font-semibold text-[#FFD447]">
              {name.trim()[0]?.toUpperCase()}
            </span>
          )}
          <div className="flex min-w-0 flex-col">
            <p className="truncate text-sm font-semibold text-foreground">{name}</p>
            {username && <p className="text-xs font-medium text-muted-foreground">{username}</p>}
          </div>
        </div>
        {typeof rating === "number" && <Stars n={rating} />}
        <p className="line-clamp-3 text-sm leading-relaxed text-foreground/85">{body}</p>
      </CardContent>
    </Card>
  );
};

export default function TestimonialMarquee({ reviews, className }: { reviews: MarqueeReview[]; className?: string }) {
  if (reviews.length === 0) return null;
  // Two rows once there are enough reviews to fill them; a short list stays as one row.
  const twoRows = reviews.length >= 4;
  const half = Math.ceil(reviews.length / 2);
  const rows = twoRows ? [reviews.slice(0, half), reviews.slice(half)] : [reviews];
  // Roughly constant speed however many cards there are.
  const duration = (n: number) => `${Math.max(20, n * 7)}s`;

  return (
    <div className={cn("relative flex w-full flex-col items-center justify-center overflow-hidden", className)}>
      {rows.map((row, r) => (
        <Marquee
          key={r}
          reverse={r === 1}
          pauseOnHover
          className="w-full"
          style={{ ["--duration" as string]: duration(row.length) }}
        >
          {row.map(({ key, ...review }) => (
            <ReviewCard key={key} {...review} />
          ))}
        </Marquee>
      ))}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background sm:w-1/4"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background sm:w-1/4"></div>
    </div>
  );
}
