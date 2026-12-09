import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HGST Admit Card & Result",
  description: "Download your Hind Guru Scholarship Test admit card and check your result with your registration number and mobile.",
  alternates: { canonical: "/scholarship/admit-card" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
