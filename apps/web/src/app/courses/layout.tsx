import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Courses — NEET, IIT-JEE, Foundation, CUET & UPSC",
  description: "Explore The Hind Guru Academy’s classroom and digital courses for NEET-UG, IIT-JEE, Foundation (Class 8–10), CUET, CLAT and UPSC in Okhla, New Delhi.",
  alternates: { canonical: "/courses" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
