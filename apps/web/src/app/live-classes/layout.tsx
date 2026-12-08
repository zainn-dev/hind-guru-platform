import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Classes",
  description: "Join live NEET, IIT-JEE and Foundation classes with The Hind Guru Academy faculty.",
  alternates: { canonical: "/live-classes" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
