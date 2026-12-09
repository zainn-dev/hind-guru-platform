import { revalidatePath } from "next/cache";
import { STARTER_POSTS } from "../../content/blog";
import { DEFAULT_SETTINGS, type Post, type ResultEntry, type Review, type Settings } from "../schemas";
import { safeRead, store, type Doc } from "./store";

/** Public-page reads. All of them survive a missing database. */

export async function getSettings(): Promise<Settings> {
  const doc = await safeRead(() => store.get<Doc & Settings>("settings", "site"), null);
  return { ...DEFAULT_SETTINGS, ...(doc ?? {}) };
}

export async function listPublishedPosts(): Promise<Post[]> {
  const db = await safeRead(() => store.list<Post>("posts"), []);
  const live = db.filter((p) => p.published);
  const taken = new Set(live.map((p) => p.slug));
  return [...live, ...STARTER_POSTS.filter((p) => !taken.has(p.slug))].sort((a, b) =>
    (b.publishedAt ?? b.createdAt).localeCompare(a.publishedAt ?? a.createdAt),
  );
}

export async function getPublishedPost(slug: string): Promise<Post | null> {
  return (await listPublishedPosts()).find((p) => p.slug === slug) ?? null;
}

export const listResultEntries = () => safeRead(() => store.list<ResultEntry>("results"), []);
export const listReviews = () => safeRead(() => store.list<Review>("reviews"), []);

/* ---------------- Google reviews (optional) ---------------- */

export type GoogleReviews = {
  rating: number;
  count: number;
  url?: string;
  reviews: Array<{ author: string; photo?: string; rating: number; text: string; when: string }>;
};

/**
 * Live rating + latest reviews from Google Places (New) when GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID
 * are set. Cached for a day.
 */
export async function getGoogleReviews(): Promise<GoogleReviews | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const place = process.env.GOOGLE_PLACE_ID;
  if (!key || !place) return null;
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(place)}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri" },
      next: { revalidate: 86400 },
    });
    if (!res.ok) return null;
    const j = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: Array<{
        rating?: number;
        text?: { text?: string };
        relativePublishTimeDescription?: string;
        authorAttribution?: { displayName?: string; photoUri?: string };
      }>;
    };
    if (!j.rating) return null;
    return {
      rating: j.rating,
      count: j.userRatingCount ?? 0,
      url: j.googleMapsUri,
      reviews: (j.reviews ?? [])
        .filter((r) => r.text?.text)
        .map((r) => ({
          author: r.authorAttribution?.displayName ?? "Google user",
          photo: r.authorAttribution?.photoUri,
          rating: r.rating ?? 5,
          text: r.text!.text!,
          when: r.relativePublishTimeDescription ?? "",
        })),
    };
  } catch {
    return null;
  }
}

/** Refresh the pages that show admin-managed content. */
/** Refresh every public page (the root layout carries courses, faculty, FAQs and contact info). */
export function revalidatePublic() {
  revalidatePath("/", "layout");
}
