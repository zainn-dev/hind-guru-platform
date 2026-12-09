import type { Metadata } from "next";
import Demo from "@/components/ui/fan-deck-card-demo";

// Preview page for the Fan Deck card component. Kept out of search results.
export const metadata: Metadata = {
  title: "Fan deck demo",
  robots: { index: false, follow: false },
};

export default function FanDeckDemoPage() {
  return <Demo />;
}
