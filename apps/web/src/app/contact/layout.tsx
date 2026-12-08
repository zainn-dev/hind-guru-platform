import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — Admissions & Counselling",
  description: "Call, WhatsApp or visit The Hind Guru Academy in Jamia Nagar, Okhla, New Delhi for admissions, HGST scholarship and hostel enquiries.",
  alternates: { canonical: "/contact" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
