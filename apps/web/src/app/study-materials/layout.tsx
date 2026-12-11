import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Study Materials — Old Test Papers, Answer Keys & Class 11 Notes",
  description: "Free PDFs from The Hind Guru Academy: batch-wise NEET and JEE test papers with answer keys, and chapter-wise Class 11 Physics, Chemistry and Biology notes.",
  alternates: { canonical: "/study-materials" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
