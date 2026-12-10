"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { BookOpen, Home, Medal, Trophy, UserRound, type LucideIcon } from "lucide-react";

/**
 * Bottom tab bar for the installed app (PWA / Play Store TWA). It is in the page on every visit but
 * only shown when <html> has the `hg-app` class (set before first paint by the script in layout.tsx)
 * and the screen is narrower than lg — in a normal browser tab the website looks exactly as before.
 */

type Tab = { href: string; label: string; icon: LucideIcon; match: (p: string) => boolean; featured?: boolean };

const TABS: Tab[] = [
  { href: "/", label: "Home", icon: Home, match: (p) => p === "/" },
  { href: "/courses", label: "Courses", icon: BookOpen, match: (p) => p.startsWith("/courses") },
  { href: "/scholarship", label: "HGST", icon: Trophy, match: (p) => p.startsWith("/scholarship"), featured: true },
  { href: "/results", label: "Results", icon: Medal, match: (p) => p.startsWith("/results") },
  {
    href: "/dashboard",
    label: "Profile",
    icon: UserRound,
    match: (p) => p.startsWith("/dashboard") || p.startsWith("/account") || p.startsWith("/login") || p.startsWith("/register"),
  },
];

export function AppTabBar() {
  const pathname = usePathname() ?? "/";

  return (
    <nav aria-label="App" className="hg-tabbar fixed inset-x-0 bottom-0 z-[45]">
      <div className="pb-[env(safe-area-inset-bottom)] border-t border-slate-200/80 bg-white/95 shadow-[0_-6px_24px_-12px_rgba(1,32,43,0.18)] backdrop-blur-md">
        <ul className="mx-auto grid h-16 max-w-md grid-cols-5 items-stretch px-1">
          {TABS.map((tab) => {
            const active = tab.match(pathname);
            const Icon = tab.icon;

            if (tab.featured) {
              return (
                <li key={tab.href} className="relative flex justify-center">
                  <Link
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className="group absolute -top-5 flex flex-col items-center"
                  >
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-full border-4 border-white shadow-[0_8px_20px_-6px_rgba(30,115,48,0.55)] transition active:scale-95 ${
                        active ? "bg-[#1E7330] text-[#FFD447]" : "bg-[#FFD447] text-[#14532D]"
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={2.2} />
                    </span>
                    <span className={`mt-0.5 text-[10.5px] font-semibold ${active ? "text-[#1E7330]" : "text-slate-600"}`}>
                      {tab.label}
                    </span>
                  </Link>
                </li>
              );
            }

            return (
              <li key={tab.href} className="flex">
                <Link
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className="relative flex flex-1 flex-col items-center justify-center gap-0.5 transition active:scale-95"
                >
                  {active && (
                    <motion.span
                      layoutId="hg-tab-pill"
                      className="absolute top-1.5 h-8 w-14 rounded-full bg-[#ECF8EE]"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    />
                  )}
                  <Icon
                    className={`relative h-[22px] w-[22px] ${active ? "text-[#1E7330]" : "text-slate-500"}`}
                    strokeWidth={active ? 2.3 : 1.9}
                  />
                  <span className={`relative text-[10.5px] ${active ? "font-semibold text-[#1E7330]" : "font-medium text-slate-500"}`}>
                    {tab.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
