"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Calendar,
  ChevronDown,
  ClipboardList,
  FileDown,
  FileText,
  GraduationCap,
  HelpCircle,
  Image as ImageIcon,
  LogIn,
  Mail,
  MessageSquare,
  Phone,
  Search,
  Sparkles,
  Trophy,
  UserCircle2,
  Users,
  Newspaper,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useSiteContent } from "./SiteContentProvider";
import { telHref } from "../lib/siteContent";
import {
  FALLBACK_TESTS,
  getSavedSession,
  saveSession,
  type StoredSession,
} from "../lib/webClient";

const PROSPECTUS_PDF = "/docs/hind-guru-prospectus-2026.pdf";

type MenuItem = { label: string; href: string; sub?: string; icon?: LucideIcon };
type NavEntry = { label: string; href: string; items?: MenuItem[]; wide?: boolean };

/** Same menu as thehindguru.com, kept in one place for desktop + mobile. */
const NAV: NavEntry[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    items: [
      { label: "About the Academy", href: "/about", sub: "Vision, campuses & hostel", icon: GraduationCap },
      { label: "Our Philosophy", href: "/philosophy", sub: "How we teach", icon: BookOpen },
      { label: "Our Faculty", href: "/faculty", sub: "Meet your teachers", icon: Users },
      { label: "Results & Achievers", href: "/results", sub: "NEET, JEE & board toppers", icon: Trophy },
      { label: "Photo Gallery", href: "/gallery", sub: "Campus life & events", icon: ImageIcon },
    ],
  },
  {
    label: "Courses",
    href: "/courses",
    wide: true,
    items: [
      { label: "NEET-UG", href: "/courses?category=NEET", sub: "Medical entrance", icon: Award },
      { label: "IIT-JEE (Mains & Adv.)", href: "/courses?category=IIT_JEE", sub: "Engineering entrance", icon: GraduationCap },
      { label: "Foundation", href: "/courses?category=FOUNDATION", sub: "Class 8th, 9th & 10th", icon: BookOpen },
      { label: "CUET & CLAT", href: "/courses?category=CUET_CLAT", sub: "Central universities & NLUs", icon: FileText },
      { label: "UPSC Civil Services", href: "/courses?category=UPSC", sub: "GS + CSAT foundation", icon: Award },
      { label: "All Courses", href: "/courses", sub: "Complete catalogue", icon: ArrowRight },
    ],
  },
  {
    label: "Admissions",
    href: "/scholarship",
    items: [
      { label: "HGST Scholarship Test", href: "/scholarship", sub: "Up to 100% tuition scholarship", icon: Trophy },
      { label: "Apply Now", href: "/scholarship#register", sub: "Register for admission", icon: ClipboardList },
      { label: "Prospectus 2026", href: PROSPECTUS_PDF, sub: "Download PDF", icon: FileDown },
      { label: "FAQs", href: "/faq", sub: "Fees, hostel, batches", icon: HelpCircle },
    ],
  },
  {
    label: "Tests & Papers",
    href: "/test-series",
    items: [
      { label: "All Test Series", href: "/test-series", sub: "NTA-pattern online mocks", icon: FileText },
      { label: "IIT-JEE Test Series", href: "/test-series/iit-jee-mains-sprint-demo-01", sub: "Mains & Advanced mocks", icon: FileText },
      { label: "NEET Test Series", href: "/test-series/neet-grand-mock-demo-01", sub: "Full-length NEET mocks", icon: FileText },
      { label: "Old Papers & Answer Keys", href: "/study-materials#papers", sub: "Batch-wise NEET & JEE tests", icon: ClipboardList },
      { label: "Class 11 Notes", href: "/study-materials#notes", sub: "Physics, Chemistry & Biology PDFs", icon: BookOpen },
      { label: "Daily Practice Quiz", href: "/#daily-quiz", sub: "5 questions every day", icon: Sparkles },
    ],
  },
  {
    label: "Student Corner",
    href: "/live-classes",
    items: [
      { label: "Live Classes", href: "/live-classes", sub: "Live & recorded lectures", icon: Video },
      { label: "Guru AI Tutor", href: "/guru-ai", sub: "Ask doubts 24/7", icon: Bot },
      { label: "Guru Connect", href: "/guru-connect", sub: "Talk to mentors", icon: MessageSquare },
      { label: "Guru Quick Meet", href: "/guru-quick-meet", sub: "Book a 1-on-1 slot", icon: Calendar },
      { label: "Blog", href: "/blog", sub: "Study plans & exam guidance", icon: Newspaper },
      { label: "Student & Parent Login", href: "/login", sub: "Attendance, marks & rank", icon: LogIn },
    ],
  },
  { label: "Contact", href: "/contact" },
];

const QUICK_SEARCH_CHIPS = [
  { label: "NEET-UG", query: "NEET" },
  { label: "IIT-JEE", query: "JEE" },
  { label: "Knowledge Train", query: "Knowledge Train" },
  { label: "CUET & CLAT", query: "CUET" },
  { label: "Physics", query: "Physics" },
  { label: "Test Series", query: "Test" },
];

const QUICK_PAGES = [
  { title: "HGST Scholarship Test", sub: "Up to 100% scholarship", href: "/scholarship", icon: Trophy },
  { title: "Photo Gallery", sub: "Okhla & Shamli campuses", href: "/gallery", icon: ImageIcon },
  { title: "IIT & NEET Test Series", sub: "Timed NTA-pattern mocks", href: "/test-series", icon: FileText },
  { title: "Live Classes", sub: "Live & recorded lectures", href: "/live-classes", icon: Video },
  { title: "Study Materials & Old Papers", sub: "Test papers, answer keys & notes", href: "/study-materials", icon: BookOpen },
  { title: "Guru Quick Meet", sub: "Book a 1-on-1 mentor slot", href: "/guru-quick-meet", icon: Calendar },
];

const isExternal = (href: string) => href.endsWith(".pdf");

function MenuLink({ item, onNavigate }: { item: MenuItem; onNavigate?: () => void }) {
  const Icon = item.icon;
  const body = (
    <>
      {Icon && (
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition group-hover/item:bg-[#ECF8EE] group-hover/item:text-[#1E7330]">
          <Icon className="h-4 w-4" />
        </span>
      )}
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-slate-800 group-hover/item:text-[#1E7330]">{item.label}</span>
        {item.sub && <span className="block text-xs text-slate-500">{item.sub}</span>}
      </span>
    </>
  );
  const cls = `group/item flex gap-3 rounded-lg px-2.5 py-2 transition hover:bg-slate-50 ${item.sub ? "items-start" : "items-center"}`;
  return isExternal(item.href) ? (
    <a href={item.href} target="_blank" rel="noreferrer" className={cls} onClick={onNavigate}>
      {body}
    </a>
  ) : (
    <Link href={item.href} className={cls} onClick={onNavigate}>
      {body}
    </Link>
  );
}

export function Navbar() {
  const { courses, faculty, info } = useSiteContent();
  const nav = useMemo(
    () =>
      NAV.map((e) => (e.items ? { ...e, items: e.items.map((i) => (i.href === PROSPECTUS_PDF ? { ...i, href: info.prospectusUrl } : i)) } : e)),
    [info.prospectusUrl],
  );
  const router = useRouter();
  const pathname = usePathname() || "/";
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  /** Desktop dropdowns open on hover/focus; scrolling closes them until the pointer moves to a menu item again. */
  const [menusClosed, setMenusClosed] = useState(false);
  const menuRef = useRef<HTMLUListElement | null>(null);
  const [session, setSession] = useState<StoredSession | null>(null);

  useEffect(() => {
    setSession(getSavedSession());
    let lastY = window.scrollY;
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (Math.abs(window.scrollY - lastY) > 4) {
        const el = document.activeElement;
        if (el instanceof HTMLElement && menuRef.current?.contains(el)) el.blur();
        setMenusClosed(true);
      }
      lastY = window.scrollY;
    };
    setScrolled(window.scrollY > 8);
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
    setOpenMobileGroup(null);
  }, [pathname]);

  // While the phone menu is open: freeze the page behind it and hide the floating buttons (.hg-float).
  useEffect(() => {
    const root = document.documentElement;
    if (!mobileOpen) return;
    root.setAttribute("data-menu-open", "");
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.removeAttribute("data-menu-open");
      root.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 60);
  }, [searchOpen]);

  // While the search dialog is open: freeze the page behind it, so scrolling past the end of
  // the results list never scrolls the website underneath.
  useEffect(() => {
    if (!searchOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      // always unlock (restoring a stale "hidden", e.g. from the preloader, would leave the page stuck)
      root.style.overflow = "";
    };
  }, [searchOpen]);

  const liveMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        courses: courses.slice(0, 4),
        faculty: faculty.slice(0, 4),
        tests: FALLBACK_TESTS.slice(0, 2),
        pages: QUICK_PAGES.slice(0, 4),
      };
    }
    return {
      courses: courses.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      ).slice(0, 4),
      faculty: faculty.filter(
        (f) => f.name.toLowerCase().includes(q) || f.subject.toLowerCase().includes(q)
      ).slice(0, 4),
      tests: FALLBACK_TESTS.filter(
        (t) => t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      ).slice(0, 3),
      pages: QUICK_PAGES.filter((p) => p.title.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q)).slice(0, 4),
    };
  }, [searchQuery, courses, faculty]);

  const noResults =
    liveMatches.courses.length === 0 &&
    liveMatches.faculty.length === 0 &&
    liveMatches.tests.length === 0 &&
    liveMatches.pages.length === 0;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
  };

  const navigateAndClose = (href: string) => {
    setSearchOpen(false);
    router.push(href);
  };

  const handleLogout = () => {
    saveSession(null);
    setSession(null);
    router.push("/");
  };

  const dashboardHref =
    session?.user.role === "ADMIN" || session?.user.role === "SUPER_ADMIN"
      ? "/admin"
      : session?.user.role === "FACULTY"
      ? "/faculty-portal"
      : "/dashboard";

  const isActive = (entry: NavEntry) => {
    if (entry.href === "/") return pathname === "/";
    const prefixes = [entry.href, ...(entry.items ?? []).map((i) => i.href.split(/[?#]/)[0])].filter(
      (h) => h !== "/" && !isExternal(h)
    );
    return prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  };

  const closeMobile = () => {
    setMobileOpen(false);
    setOpenMobileGroup(null);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 w-full">
        {/* Announcement strip */}
        <div className="hg-strip h-8 bg-[#14532D] text-[12px] text-white/85">
          <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <p className="min-w-0 truncate">
              {info.announcementTitle && <span className="font-semibold text-[#FFD447]">{info.announcementTitle}</span>}
              {info.announcementText && (
                <span className="hidden sm:inline">
                  {info.announcementTitle ? " · " : ""}
                  {info.announcementText}
                </span>
              )}
            </p>
            <div className="flex shrink-0 items-center gap-5">
              <a href={telHref(info.phones[0] ?? "")} className="inline-flex items-center gap-1.5 hover:text-white transition">
                <Phone className="h-3.5 w-3.5" /> {info.phones[0]}
              </a>
              <a
                href={`mailto:${info.email}`}
                className="hidden lg:inline-flex items-center gap-1.5 hover:text-white transition"
              >
                <Mail className="h-3.5 w-3.5" /> {info.email}
              </a>
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div
          className={`w-full border-b bg-white transition-[box-shadow,border-color] duration-200 ${
            scrolled ? "border-transparent shadow-[0_1px_0_rgba(15,23,42,0.06),0_8px_24px_-12px_rgba(15,23,42,0.12)]" : "border-slate-200/80"
          }`}
        >
          <nav aria-label="Main" className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center gap-4 2xl:gap-6">
              <Link href="/" className="shrink-0" aria-label="The Hind Guru Academy — Home">
                <BrandLogo />
              </Link>

              {/* Desktop menu */}
              <ul
                ref={menuRef}
                data-menus-closed={menusClosed ? "" : undefined}
                onPointerLeave={() => setMenusClosed(false)}
                className="nav-menus hidden xl:flex flex-1 items-center justify-center gap-0.5 2xl:gap-1"
              >
                {nav.map((entry) => {
                  const active = isActive(entry);
                  const linkCls = `relative inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 2xl:px-3 py-2 text-[14px] font-medium transition ${
                    active ? "text-[#1E7330]" : "text-slate-600 hover:text-slate-900"
                  }`;
                  const indicator = (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2.5 2xl:inset-x-3 -bottom-[13px] h-[2px] rounded-full bg-[#2E9E44] transition-opacity ${
                        active ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  );

                  if (!entry.items) {
                    return (
                      <li key={entry.label}>
                        <Link href={entry.href} className={linkCls} aria-current={active ? "page" : undefined}>
                          {entry.label}
                          {indicator}
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li key={entry.label} className="group relative" onPointerEnter={() => setMenusClosed(false)}>
                      <Link href={entry.href} className={linkCls} aria-haspopup="true">
                        {entry.label}
                        <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                        {indicator}
                      </Link>
                      <div
                        className={`nav-dropdown invisible absolute top-full z-10 pt-3 opacity-0 translate-y-1 transition duration-150 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 ${
                          entry.wide ? "left-1/2 -translate-x-1/2 w-[520px]" : "left-0 w-64"
                        }`}
                      >
                        <div
                          className={`rounded-xl border border-slate-200 bg-white p-2 shadow-[0_16px_40px_-16px_rgba(15,23,42,0.25)] ${
                            entry.wide ? "grid grid-cols-2 gap-0.5" : "space-y-0.5"
                          }`}
                        >
                          {entry.items.map((item) => (
                            <MenuLink key={item.label} item={item} />
                          ))}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Actions */}
              <div className="ml-auto flex shrink-0 items-center gap-2 xl:ml-0">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search (Ctrl + K)"
                  title="Search (Ctrl + K)"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm text-slate-500 transition hover:border-slate-300 hover:text-slate-800"
                >
                  <Search className="h-4 w-4" />
                  <span className="hidden 2xl:inline pr-6">Search</span>
                  <kbd className="hidden 2xl:inline rounded border border-slate-200 bg-slate-50 px-1.5 text-[10px] font-medium text-slate-500">
                    Ctrl K
                  </kbd>
                </button>

                {session ? (
                  <div className="hidden sm:flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition"
                    >
                      Logout
                    </button>
                    <Link
                      href={dashboardHref}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#2E9E44] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E7330] transition"
                    >
                      <UserCircle2 className="h-4 w-4" /> Dashboard
                    </Link>
                  </div>
                ) : (
                  <div className="hidden sm:flex items-center gap-1">
                    <Link
                      href="/login"
                      className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:text-[#1E7330] transition"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/scholarship#register"
                      className="whitespace-nowrap rounded-lg bg-[#2E9E44] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E7330] transition"
                    >
                      Apply Now
                    </Link>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setMobileOpen((v) => !v)}
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                  className="xl:hidden relative flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-lg border border-slate-200 text-slate-800 hover:bg-slate-50 transition"
                >
                  <motion.span
                    animate={mobileOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="block h-[1.5px] w-[18px] rounded-full bg-current"
                  />
                  <motion.span
                    animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                    transition={{ duration: 0.15 }}
                    className="block h-[1.5px] w-[18px] rounded-full bg-current"
                  />
                  <motion.span
                    animate={mobileOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="block h-[1.5px] w-[18px] rounded-full bg-current"
                  />
                </button>
              </div>
            </div>

            {/* Mobile drawer */}
            <AnimatePresence initial={false}>
              {mobileOpen && (
                <motion.div
                  key="mobile-drawer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="xl:hidden overflow-hidden border-t border-slate-100"
                >
                  <div className="max-h-[calc(100vh-112px)] overflow-y-auto pb-4 pt-2">
                    <ul className="divide-y divide-slate-100">
                      {nav.map((entry) => {
                        const active = isActive(entry);
                        if (!entry.items) {
                          return (
                            <li key={entry.label}>
                              <Link
                                href={entry.href}
                                onClick={closeMobile}
                                className={`flex items-center justify-between py-3.5 text-[15px] font-medium ${
                                  active ? "text-[#1E7330]" : "text-slate-800"
                                }`}
                              >
                                {entry.label}
                              </Link>
                            </li>
                          );
                        }
                        const expanded = openMobileGroup === entry.label;
                        return (
                          <li key={entry.label}>
                            <button
                              type="button"
                              onClick={() => setOpenMobileGroup((cur) => (cur === entry.label ? null : entry.label))}
                              aria-expanded={expanded}
                              className={`flex w-full items-center justify-between py-3.5 text-left text-[15px] font-medium ${
                                active || expanded ? "text-[#1E7330]" : "text-slate-800"
                              }`}
                            >
                              {entry.label}
                              <ChevronDown
                                className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                              />
                            </button>
                            <AnimatePresence initial={false}>
                              {expanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                  className="overflow-hidden"
                                >
                                  <div className="-mx-2.5 grid grid-cols-1 sm:grid-cols-2 gap-0.5 pb-3">
                                    {entry.items.map((item) => (
                                      <MenuLink key={item.label} item={item} onNavigate={closeMobile} />
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      <Link
                        href={session ? dashboardHref : "/login"}
                        onClick={closeMobile}
                        className="rounded-lg border border-slate-200 py-2.5 text-center text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
                      >
                        {session ? "Dashboard" : "Log in"}
                      </Link>
                      <Link
                        href="/scholarship#register"
                        onClick={closeMobile}
                        className="rounded-lg bg-[#2E9E44] py-2.5 text-center text-sm font-semibold text-white hover:bg-[#1E7330] transition"
                      >
                        Apply Now
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
        </div>
      </header>

      {/* Dim page behind the mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="xl:hidden fixed inset-0 z-40 bg-slate-900/40"
          />
        )}
      </AnimatePresence>

      {/* Search (Ctrl/Cmd + K) */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-[70] flex items-start justify-center overscroll-none bg-slate-900/50 px-4 pt-16 sm:pt-24"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[calc(100vh-5rem)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_64px_-16px_rgba(15,23,42,0.4)]"
            >
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 border-b border-slate-200 py-2.5 pl-4 pr-2.5 sm:gap-3 sm:py-3.5 sm:pr-3">
                <Search className="h-5 w-5 shrink-0 text-slate-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses, faculty, tests…"
                  className="min-w-0 flex-1 bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="shrink-0 px-1 text-xs font-medium text-slate-400 hover:text-slate-700"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  title="Close (Esc)"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200 hover:text-slate-900 active:scale-95 sm:h-9 sm:w-9"
                >
                  <X className="h-5 w-5" strokeWidth={2.4} />
                </button>
              </form>

              <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-100 px-4 py-2.5 no-scrollbar">
                <span className="shrink-0 text-xs text-slate-400">Popular:</span>
                {QUICK_SEARCH_CHIPS.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setSearchQuery(c.query)}
                    className="shrink-0 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:border-[#2E9E44] hover:text-[#1E7330] transition"
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div data-lenis-prevent className="max-h-[58vh] space-y-5 overflow-y-auto overscroll-contain p-3 sm:p-4">
                {liveMatches.courses.length > 0 && (
                  <div>
                    <div className="px-2 pb-1.5 text-xs font-medium text-slate-400">Courses</div>
                    {liveMatches.courses.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => navigateAndClose(`/courses/${c.slug}`)}
                        className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-slate-50"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ECF8EE] text-[#1E7330]">
                          <GraduationCap className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-slate-900">{c.title}</span>
                          <span className="block truncate text-xs text-slate-500">{c.classEligibility}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {liveMatches.faculty.length > 0 && (
                  <div>
                    <div className="px-2 pb-1.5 text-xs font-medium text-slate-400">Faculty</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2">
                      {liveMatches.faculty.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => navigateAndClose(`/faculty/${f.id}`)}
                          className="flex items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-slate-50"
                        >
                          <img src={f.imageUrl} alt="" loading="lazy" className="h-9 w-9 shrink-0 rounded-full object-cover" />
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-medium text-slate-900">{f.name}</span>
                            <span className="block truncate text-xs text-slate-500">
                              {f.subject} · {f.experienceYears}+ yrs
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {(liveMatches.tests.length > 0 || liveMatches.pages.length > 0) && (
                  <div>
                    <div className="px-2 pb-1.5 text-xs font-medium text-slate-400">Tests &amp; pages</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2">
                      {liveMatches.tests.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => navigateAndClose(`/test-series/${t.slug}`)}
                          className="flex items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-slate-50"
                        >
                          <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                          <span className="truncate text-sm text-slate-800">{t.title}</span>
                        </button>
                      ))}
                      {liveMatches.pages.map((p) => (
                        <button
                          key={p.href}
                          type="button"
                          onClick={() => navigateAndClose(p.href)}
                          className="flex items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-slate-50"
                        >
                          <p.icon className="h-4 w-4 shrink-0 text-slate-400" />
                          <span className="truncate text-sm text-slate-800">{p.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {noResults && (
                  <div className="space-y-3 py-10 text-center">
                    <div className="text-sm text-slate-600">No results for “{searchQuery}”</div>
                    <button
                      type="button"
                      onClick={() => navigateAndClose(`/courses?search=${encodeURIComponent(searchQuery)}`)}
                      className="rounded-lg bg-[#2E9E44] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E7330]"
                    >
                      Search all courses
                    </button>
                  </div>
                )}
              </div>

              <div className="hidden items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-xs text-slate-500 sm:flex">
                <span>
                  <kbd className="rounded border border-slate-200 bg-white px-1">Enter</kbd> to search all courses
                </span>
                <span>
                  <kbd className="rounded border border-slate-200 bg-white px-1">Esc</kbd> to close
                </span>
              </div>
              {/* phones have no Esc key: a big close button at the bottom */}
              <div className="border-t border-slate-100 bg-slate-50 p-2.5 sm:hidden">
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2.5 text-sm font-semibold text-slate-700 active:bg-slate-100"
                >
                  <X className="h-4 w-4" /> Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
