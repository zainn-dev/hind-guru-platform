import { Star } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { DEMO_TESTIMONIALS } from "../../content/testimonials";
import { topperPhoto } from "../../lib/topperPhotos";
import type { Review } from "../../lib/schemas";
import type { GoogleReviews } from "../../lib/server/data";
import TestimonialMarquee, { type MarqueeReview } from "../ui/marquee-01";

function Stars({ n, size = "h-4 w-4" }: { n: number; size?: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${size} ${i <= Math.round(n) ? "fill-[#F5B301] text-[#F5B301]" : "fill-slate-200 text-slate-200"}`} aria-hidden="true" />
      ))}
    </span>
  );
}

type Card = { key: string; author: string; tag: string; rating?: number; text: string; photo?: string };

/**
 * Parent & student reviews as a two-row scrolling marquee: live Google reviews when connected,
 * otherwise the ones added in the admin, always followed by our toppers' own words
 * (HIND_GURU_SITE_DATA.testimonials) so the section is never empty.
 */
const STUDENT_CARDS: Card[] = HIND_GURU_SITE_DATA.testimonials.map((t) => {
  const [name, ...rest] = t.studentName.split(" (");
  const author = name ?? t.studentName;
  return { key: t.id, author, tag: rest.join(" (").replace(/\)$/, "") || "Student", text: t.quote, photo: topperPhoto(author) };
});

const DEMO_CARDS: Card[] = DEMO_TESTIMONIALS.map((t) => ({ key: t.id, author: t.name, tag: t.role, rating: t.rating, text: t.text }));

export function ReviewsSection({ google, manual }: { google: GoogleReviews | null; manual: Review[] }) {
  const live: Card[] =
    google && google.reviews.length > 0
      ? google.reviews.slice(0, 12).map((r, i) => ({ key: `g${i}`, author: r.author, tag: r.when, rating: r.rating, text: r.text, photo: r.photo }))
      : manual
          .slice()
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
          .slice(0, 12)
          .map((r) => ({ key: r.id, author: r.author, tag: r.role, rating: r.rating, text: r.text }));
  // students and demo reviews alternate so both marquee rows get a mix
  const mixed = STUDENT_CARDS.flatMap((c, i) => [c, ...(DEMO_CARDS[i] ? [DEMO_CARDS[i]] : [])]).concat(DEMO_CARDS.slice(STUDENT_CARDS.length));
  const cards = [...live, ...mixed];
  const marquee: MarqueeReview[] = cards.map((c) => ({ key: c.key, name: c.author, username: c.tag, body: c.text, rating: c.rating, profile: c.photo }));

  return (
    <section aria-labelledby="reviews-h" className="section">
      <div className="container-page">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id="reviews-h" className="text-[26px] font-semibold leading-[1.3] text-[#01202B] sm:text-[30px] lg:text-[36px]">
              What parents &amp; students say
            </h2>
            <p className="mt-3 text-[15px] text-slate-700">Honest words from the families who study with us.</p>
          </div>
          {google && (
            <a
              href={google.url ?? "https://www.google.com/maps"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 hover:border-slate-400"
            >
              <span className="text-[28px] font-semibold leading-none text-[#01202B]">{google.rating.toFixed(1)}</span>
              <span>
                <Stars n={google.rating} />
                <span className="block text-[12.5px] text-slate-600">{google.count.toLocaleString("en-IN")} Google reviews</span>
              </span>
            </a>
          )}
        </div>
      </div>

      <TestimonialMarquee className="mt-8" reviews={marquee} />

      <div className="container-page">
        {google && google.reviews.length > 0 && <p className="mt-4 text-[12px] text-slate-500">Reviews from Google.</p>}
      </div>
    </section>
  );
}
