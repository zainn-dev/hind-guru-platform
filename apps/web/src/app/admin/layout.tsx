import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | The Hind Guru Academy",
  robots: { index: false, follow: false },
};

/**
 * The admin area is its own app: `.hg-admin-shell` hides the public site's header, footer,
 * floating buttons and app tab bar (see globals.css), so it never looks like a student page.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className="hg-admin-shell min-h-[100dvh] bg-[#F4F7F5]">{children}</div>;
}
