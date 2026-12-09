import { HomeContent } from "../components/home/HomeContent";
import { HgstStrip } from "../components/hgst/HgstStrip";
import { ReviewsSection } from "../components/home/ReviewsSection";
import { LatestPosts } from "../components/home/LatestPosts";
import { getGoogleReviews, getSettings, listPublishedPosts, listResultEntries, listReviews } from "../lib/server/data";

export const revalidate = 300;

export default async function HomePage() {
  const [settings, results, reviews, google, posts] = await Promise.all([
    getSettings(),
    listResultEntries(),
    listReviews(),
    getGoogleReviews(),
    listPublishedPosts(),
  ]);

  return (
    <HomeContent
      hgst={<HgstStrip settings={settings} />}
      reviews={<ReviewsSection google={google} manual={reviews} />}
      blog={<LatestPosts posts={posts} />}
      resultsExtra={results.map(({ id, name, exam, year, score, detail }) => ({ id, name, exam, year, score, detail }))}
    />
  );
}
