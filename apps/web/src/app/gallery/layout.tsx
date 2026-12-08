import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photo Gallery — Campus, Classes & Results",
  description: "Photos from The Hind Guru Academy: Okhla campus, classrooms, library, hostel, events and result celebrations.",
  alternates: { canonical: "/gallery" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
