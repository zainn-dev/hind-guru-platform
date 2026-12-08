import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guru Quick Meet — Book a Session",
  description: "Book a quick one-to-one session with a Hind Guru mentor.",
  alternates: { canonical: "/guru-quick-meet" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
