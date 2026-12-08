import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guru Connect — Talk to Faculty",
  description: "Connect with The Hind Guru Academy faculty for guidance and doubt sessions.",
  alternates: { canonical: "/guru-connect" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
