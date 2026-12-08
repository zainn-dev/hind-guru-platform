import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Study Materials — Notes, PYQs & Practice",
  description: "Free study materials from The Hind Guru Academy: chapter notes, previous year questions and practice sheets for NEET, JEE and Foundation.",
  alternates: { canonical: "/study-materials" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
