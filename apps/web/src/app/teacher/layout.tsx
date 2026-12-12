import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Teacher inbox | The Hind Guru Academy",
  robots: { index: false, follow: false },
};

/** Same standalone shell as /admin: no public header, footer or floating buttons. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className="hg-admin-shell min-h-[100dvh] bg-[#F3F6F4]">{children}</div>;
}
