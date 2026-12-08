import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guru AI — 24/7 Doubt Solver",
  description: "Ask Guru AI your NEET, JEE and board exam doubts any time and get step-by-step explanations.",
  alternates: { canonical: "/guru-ai" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
