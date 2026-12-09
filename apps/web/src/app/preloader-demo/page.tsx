import type { Metadata } from "next";
import Demo from "@/components/ui/amour-sunrise-preloader-demo";

// Preview page for the Amour Sunrise preloader. Kept out of search results.
export const metadata: Metadata = {
  title: "Preloader demo",
  robots: { index: false, follow: false },
};

export default function PreloaderDemoPage() {
  return <Demo />;
}
