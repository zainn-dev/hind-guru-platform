import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs — Admissions, Fees, Scholarship & Hostel",
  description: "Answers to common questions about courses, admissions, HGST scholarship, hostel and campuses at The Hind Guru Academy.",
  alternates: { canonical: "/faq" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
