"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  MessageSquare,
  Phone,
  Play,
  Search,
  UserCircle2,
  Users,
  Video,
  X,
} from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { BrandLogo } from "./BrandLogo";
import {
  FALLBACK_COURSES,
  FALLBACK_FACULTY,
  FALLBACK_TESTS,
  getSavedSession,
  saveSession,
  type StoredSession,
} from "../lib/webClient";

const QUICK_SEARCH_CHIPS = [
  { label: "NEET-UG", query: "NEET" },
  { label: "IIT-JEE", query: "JEE" },
  { label: "Knowledge Train", query: "Knowledge Train" },
  { label: "CUET & CLAT", query: "CUET" },
  { label: "Physics Faculty", query: "Physics" },
  { label: "Test Series", query: "Test" },
];

const QUICK_PAGES = [
  { title: "Insta Video Reels Gallery", sub: "60s concept reels & campus tours", href: "/video-gallery", icon: Play },
  { title: "Campus Photo Gallery", sub: "Okhla, South Ex & Shamli visuals", href: "/gallery", icon: ImageIcon },
  { title: "IIT & NEET Test Series", sub: "Timed NTA-pattern mock exams", href: "/test-series", icon: FileText },
  { title: "Live Classes Schedule", sub: "Join live & recorded lectures", href: "/live-classes", icon: Video },
  { title: "Study Materials & Old Papers", sub: "PYQs & NCERT revision notes", href: "/study-materials", icon: BookOpen },
  { title: "Guru Quick Meet (1-on-1)", sub: "Book a mentor slot", href: "/guru-quick-meet", icon: Calendar },
];

export function Navbar() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [session, setSession] = useState<StoredSession | null>(null);

  useEffect(() => {
    setSession(getSavedSession());
    const onScroll = () => setScrolled(window.scrollY > 18);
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

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  const liveMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        courses: FALLBACK_COURSES.slice(0, 3),
        faculty: FALLBACK_FACULTY.slice(0, 3),
        tests: FALLBACK_TESTS.slice(0, 2),
        pages: QUICK_PAGES.slice(0, 4),
      };
    }
    return {
      courses: FALLBACK_COURSES.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      ).slice(0, 4),
      faculty: FALLBACK_FACULTY.filter(
        (f) => f.name.toLowerCase().includes(q) || f.subject.toLowerCase().includes(q)
      ).slice(0, 4),
      tests: FALLBACK_TESTS.filter(
        (t) => t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      ).slice(0, 3),
      pages: QUICK_PAGES.filter(
        (p) => p.title.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q)
      ).slice(0, 4),
    };
  }, [searchQuery]);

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

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full">
        {/* Top Academic Notice Strip */}
        <div className="bg-[#1E7330] text-white text-xs py-1.5 px-4">
          <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3 font-medium">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFD447] px-2.5 py-0.5 text-[11px] font-extrabold text-[#14532D]">
                ADMISSIONS 2026–27
              </span>
              <span className="hidden sm:inline text-white/95">
                {HIND_GURU_SITE_DATA.brand.scholarshipBanner}
              </span>
            </div>
            <div className="flex items-center gap-4 text-white/95">
              <a href="tel:+919206961786" className="inline-flex items-center gap-1 hover:text-[#FFD447] transition">
                <Phone className="h-3.5 w-3.5" /> +91-9206961786
              </a>
              <a href="mailto:info@thehindguru.com" className="hidden md:inline hover:text-[#FFD447] transition">
                info@thehindguru.com
              </a>
            </div>
          </div>
        </div>

        {/* Crisp Full-Width Academic White Navbar */}
        <div className={`w-full bg-white border-b border-slate-200 transition-shadow duration-200 ${scrolled ? "shadow-md" : "shadow-sm"}`}>
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="h-[64px] flex items-center justify-between gap-3">
              <Link href="/" className="shrink-0">
                <BrandLogo className="h-10 w-auto" />
              </Link>

              {/* Exact Menu from thehindguru.com */}
              <div className="hidden xl:flex items-center gap-0.5 text-[13.5px] font-semibold text-[#162230]">
                <Link href="/" className="px-3 py-2 rounded-full hover:bg-[#2E9E44]/10 hover:text-[#1E7330] transition">
                  Home
                </Link>

                {/* About Us Dropdown */}
                <div className="relative group">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#2E9E44]/10 hover:text-[#1E7330] transition"
                  >
                    About Us <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2.5 w-56">
                    <div className="glass-card rounded-2xl p-2 space-y-1">
                      <Link href="/about" className="shimmer-card block rounded-xl px-3.5 py-2.5 bg-white/60 hover:bg-white text-xs font-bold text-[#162230]">
                        About Us
                      </Link>
                      <Link href="/philosophy" className="shimmer-card block rounded-xl px-3.5 py-2.5 bg-white/60 hover:bg-white text-xs font-bold text-[#162230]">
                        Philosophy
                      </Link>
                      <Link href="/results" className="shimmer-card block rounded-xl px-3.5 py-2.5 bg-white hover:bg-[#ECF8EE] text-xs font-bold text-[#162230]">
                        Results &amp; Achievements
                      </Link>
                      <a
                        href="/docs/hind-guru-prospectus-2026.pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="shimmer-card block rounded-xl px-3.5 py-2.5 bg-[#ECF8EE] hover:bg-[#2E9E44] hover:text-white text-xs font-extrabold text-[#1E7330] transition"
                      >
                        Prospectus 2026 (PDF)
                      </a>
                    </div>
                  </div>
                </div>

                {/* Courses Mega-Menu */}
                <div className="relative group">
                  <Link
                    href="/courses"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#2E9E44]/10 hover:text-[#1E7330] transition"
                  >
                    Courses <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2.5 w-[470px]">
                    <div className="glass-card rounded-[24px] p-4 space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { title: "NEET", sub: "Medical Entrance Coaching", href: "/courses?category=NEET", icon: Award },
                          { title: "JEE (Mains & Advanced)", sub: "IIT-JEE Engineering Prep", href: "/courses?category=IIT_JEE", icon: GraduationCap },
                          { title: "Foundation Course", sub: "Class 8th, 9th & 10th", href: "/courses?category=FOUNDATION", icon: BookOpen },
                          { title: "CUET & CLAT", sub: "Central Universities & NLUs", href: "/courses?category=CUET_CLAT", icon: FileText },
                          { title: "UPSC Civil Services", sub: "GS + CSAT Foundation", href: "/courses?category=UPSC", icon: Award },
                          { title: "All Courses", sub: "View Complete Catalog", href: "/courses", icon: ArrowRight },
                        ].map((item) => (
                          <Link
                            key={item.title}
                            href={item.href}
                            className="shimmer-card flex items-start gap-2.5 rounded-2xl p-2.5 bg-white/65 hover:bg-white transition"
                          >
                            <div className="h-9 w-9 rounded-full bg-[#2E9E44]/10 text-[#1E7330] flex items-center justify-center shrink-0">
                              <item.icon className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-xs font-extrabold text-[#162230]">{item.title}</div>
                              <div className="text-[11px] text-[#667085]">{item.sub}</div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <Link href="/faculty" className="px-3 py-2 rounded-full hover:bg-[#2E9E44]/10 hover:text-[#1E7330] transition">
                  Faculty
                </Link>

                {/* Gallery Dropdown */}
                <div className="relative group">
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#2E9E44]/10 hover:text-[#1E7330] transition"
                  >
                    Gallery <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2.5 w-60">
                    <div className="glass-card rounded-2xl p-2.5 space-y-1.5">
                      <Link href="/gallery" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                        <ImageIcon className="h-4 w-4 text-[#1E7330]" /> Photo Gallery
                      </Link>
                      <Link href="/video-gallery" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                        <Play className="h-4 w-4 text-[#1E7330]" /> Video Gallery (Reels)
                      </Link>
                      <Link href="/guru-shorts" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                        <Video className="h-4 w-4 text-[#1E7330]" /> Guru Shorts
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Old Paper & Tests Dropdown */}
                <div className="relative group">
                  <Link
                    href="/test-series"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#2E9E44]/10 hover:text-[#1E7330] transition"
                  >
                    Old Paper & Tests <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute right-0 top-full pt-2.5 w-64">
                    <div className="glass-card rounded-2xl p-2.5 space-y-1.5">
                      <Link href="/test-series/iit-jee-mains-sprint-demo-01" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                        <FileText className="h-4 w-4 text-[#1E7330]" /> IIT Test Series
                      </Link>
                      <Link href="/test-series/neet-grand-mock-demo-01" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                        <FileText className="h-4 w-4 text-[#1E7330]" /> NEET Test Series
                      </Link>
                      <Link href="/study-materials" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                        <BookOpen className="h-4 w-4 text-[#1E7330]" /> Study Materials & Old Papers
                      </Link>
                      <Link href="/live-classes" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                        <Video className="h-4 w-4 text-[#1E7330]" /> Live Classes
                      </Link>
                      <Link href="/guru-connect" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                        <MessageSquare className="h-4 w-4 text-[#1E7330]" /> Guru Connect
                      </Link>
                      <Link href="/guru-quick-meet" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                        <Calendar className="h-4 w-4 text-[#1E7330]" /> Quick Meet
                      </Link>
                    </div>
                  </div>
                </div>

                <Link href="/contact" className="px-3 py-2 rounded-full hover:bg-[#2E9E44]/10 hover:text-[#1E7330] transition">
                  Contact
                </Link>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-2">
                {/* Impressive Spotlight Search Trigger Pill */}
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Open Spotlight Search"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2E9E44]/15 bg-white/80 px-3 sm:px-3.5 py-2 text-xs font-semibold text-[#1E7330] hover:bg-white hover:border-[#2E9E44]/35 shadow-sm transition"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span className="hidden md:inline text-slate-500">Search...</span>
                  <kbd className="hidden lg:inline-block rounded-md bg-[#2E9E44]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#1E7330]">
                    ⌘K
                  </kbd>
                </button>

                {session ? (
                  <div className="hidden sm:flex items-center gap-2">
                    <Link
                      href={dashboardHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2E9E44] text-white text-xs font-bold shadow-md hover:bg-[#1E7330] transition"
                    >
                      <UserCircle2 className="h-4 w-4 text-[#FFD447]" />
                      Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="px-3 py-2 rounded-full text-xs font-semibold text-slate-600 hover:bg-white/80 transition"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="hidden sm:flex items-center gap-2">
                    <Link
                      href="/login"
                      className="px-4 py-2 rounded-full border border-[#2E9E44]/20 bg-white/75 text-xs font-bold text-[#1E7330] hover:bg-white transition"
                    >
                      Login
                    </Link>
                    <Link
                      href="/register"
                      className="px-4 py-2 rounded-full bg-[#2E9E44] text-white text-xs font-bold shadow-[0_10px_24px_rgba(46,158,68,0.34)] hover:bg-[#1E7330] transition"
                    >
                      Apply Now
                    </Link>
                  </div>
                )}

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMobileOpen((v) => !v)}
                  aria-label="Toggle mobile menu"
                  aria-expanded={mobileOpen}
                  className="xl:hidden relative h-10 w-10 rounded-full border border-[#2E9E44]/20 bg-white/85 text-[#1E7330] flex flex-col items-center justify-center gap-[5px] shadow-sm hover:bg-white transition"
                >
                  <motion.span
                    animate={mobileOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="block h-[2px] w-[18px] rounded-full bg-[#2E9E44] origin-center"
                  />
                  <motion.span
                    animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="block h-[2px] w-[18px] rounded-full bg-[#2E9E44]"
                  />
                  <motion.span
                    animate={mobileOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="block h-[2px] w-[18px] rounded-full bg-[#2E9E44] origin-center"
                  />
                </motion.button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {mobileOpen && (
                <motion.div
                  key="mobile-drawer"
                  initial={{ height: 0, opacity: 0, y: -6 }}
                  animate={{ height: "auto", opacity: 1, y: 0 }}
                  exit={{ height: 0, opacity: 0, y: -6 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  className="xl:hidden overflow-hidden border-t border-[#2E9E44]/10"
                >
                  <div className="max-h-[75vh] overflow-y-auto py-3 px-1 space-y-2 text-xs sm:text-sm font-semibold">
                    {/* Direct Top Links (3-pill row on mobile) */}
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        ["Home", "/"],
                        ["Faculty", "/faculty"],
                        ["Contact", "/contact"],
                      ].map(([label, href]) => (
                        <Link
                          key={href}
                          href={href!}
                          onClick={() => {
                            setMobileOpen(false);
                            setOpenMobileGroup(null);
                          }}
                          className="text-center rounded-xl bg-white/75 border border-[#2E9E44]/12 px-2.5 py-2 text-[#162230] hover:bg-[#2E9E44]/10 hover:text-[#1E7330] transition"
                        >
                          {label}
                        </Link>
                      ))}
                    </div>

                    {/* Interactive Expandable Mobile Submenus */}
                    <div className="space-y-1.5">
                      {[
                        {
                          key: "about",
                          title: "About Us",
                          items: [
                            ["About Academy", "/about"],
                            ["Philosophy", "/philosophy"],
                            ["Results & Achievers", "/results"],
                            ["Prospectus 2026 (PDF)", "/docs/hind-guru-prospectus-2026.pdf"],
                          ],
                        },
                        {
                          key: "courses",
                          title: "Courses",
                          items: [
                            ["NEET-UG Medical", "/courses?category=NEET"],
                            ["IIT-JEE (Mains & Adv)", "/courses?category=IIT_JEE"],
                            ["Foundation (8th–10th)", "/courses?category=FOUNDATION"],
                            ["CUET & CLAT", "/courses?category=CUET_CLAT"],
                            ["UPSC Civil Services", "/courses?category=UPSC"],
                            ["All Courses", "/courses"],
                          ],
                        },
                        {
                          key: "gallery",
                          title: "Gallery",
                          items: [
                            ["Photo Gallery", "/gallery"],
                            ["Video Reels", "/video-gallery"],
                            ["Guru Shorts", "/guru-shorts"],
                          ],
                        },
                        {
                          key: "tests",
                          title: "Old Paper & Tests",
                          items: [
                            ["IIT Test Series", "/test-series/iit-jee-mains-sprint-demo-01"],
                            ["NEET Test Series", "/test-series/neet-grand-mock-demo-01"],
                            ["Study Material & PYQs", "/study-materials"],
                            ["Live Classes", "/live-classes"],
                            ["Guru Connect", "/guru-connect"],
                            ["Quick Meet", "/guru-quick-meet"],
                          ],
                        },
                      ].map((group) => {
                        const isExpanded = openMobileGroup === group.key;
                        return (
                          <div
                            key={group.key}
                            className="rounded-2xl bg-white/70 border border-[#2E9E44]/12 overflow-hidden"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setOpenMobileGroup((cur) => (cur === group.key ? null : group.key))
                              }
                              aria-expanded={isExpanded}
                              className={`w-full flex items-center justify-between px-3.5 py-2.5 text-left font-bold transition ${
                                isExpanded
                                  ? "bg-[#2E9E44] text-white"
                                  : "text-[#162230] hover:bg-[#2E9E44]/8"
                              }`}
                            >
                              <span>{group.title}</span>
                              <motion.span
                                animate={{ rotate: isExpanded ? 180 : 0 }}
                                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                className="shrink-0"
                              >
                                <ChevronDown className="h-4 w-4" />
                              </motion.span>
                            </button>

                            <AnimatePresence initial={false}>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                  className="overflow-hidden"
                                >
                                  <div className="p-2 grid grid-cols-2 gap-1.5 bg-white/80">
                                    {group.items.map(([label, href]) => (
                                      <Link
                                        key={href}
                                        href={href!}
                                        onClick={() => {
                                          setMobileOpen(false);
                                          setOpenMobileGroup(null);
                                        }}
                                        className="flex items-center justify-between rounded-xl bg-[#ECF8EE]/60 hover:bg-[#2E9E44]/10 px-2.5 py-2 text-[11px] font-bold text-[#162230] hover:text-[#1E7330] transition"
                                      >
                                        <span className="truncate">{label}</span>
                                        <ArrowRight className="h-3 w-3 text-[#1E7330]/60 shrink-0 ml-1" />
                                      </Link>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-2 pb-1 flex gap-2.5">
                      <Link
                        href={session ? dashboardHref : "/login"}
                        onClick={() => {
                          setMobileOpen(false);
                          setOpenMobileGroup(null);
                        }}
                        className="flex-1 text-center rounded-full border border-[#2E9E44]/25 bg-white/85 py-2.5 text-[#1E7330] font-bold hover:bg-white transition"
                      >
                        {session ? "Dashboard" : "Login"}
                      </Link>
                      <Link
                        href="/register"
                        onClick={() => {
                          setMobileOpen(false);
                          setOpenMobileGroup(null);
                        }}
                        className="flex-1 text-center rounded-full bg-[#2E9E44] py-2.5 text-white font-bold shadow-md hover:bg-[#1E7330] transition"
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

      {/* Crisp Dim Overlay When Mobile Menu Is Open */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.26 }}
            onClick={() => setMobileOpen(false)}
            className="xl:hidden fixed inset-0 z-40 bg-slate-900/45"
          />
        )}
      </AnimatePresence>

      {/* ACADEMIC SPOTLIGHT SEARCH MODAL (Cmd+K / Click) */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-[70] bg-slate-900/55 flex items-start justify-center pt-16 sm:pt-24 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: -16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -12 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-[28px] glass-card bg-white/95 border border-white/80 shadow-[0_32px_90px_-14px_rgba(15,23,42,0.45)] overflow-hidden"
            >
              {/* Search Input Header */}
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 px-5 py-4 border-b border-[#2E9E44]/10 bg-white/80">
                <div className="h-9 w-9 rounded-full bg-[#2E9E44] text-[#FFD447] flex items-center justify-center shrink-0">
                  <Search className="h-4 w-4" />
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses, faculty gurus, NEET/JEE tests, or reels..."
                  className="flex-1 bg-transparent text-sm sm:text-base font-medium text-[#162230] placeholder:text-slate-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-bold text-slate-400 hover:text-[#1E7330] px-2"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="rounded-full p-1.5 text-slate-500 hover:bg-[#2E9E44]/10 hover:text-[#1E7330]"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>

              {/* Quick Filter Chips */}
              <div className="px-5 py-2.5 flex items-center gap-2 overflow-x-auto border-b border-slate-100 bg-[#F8FAF8]/80">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 shrink-0">
                  Trending:
                </span>
                {QUICK_SEARCH_CHIPS.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setSearchQuery(c.query)}
                    className="shrink-0 rounded-full bg-white border border-[#2E9E44]/15 px-3 py-1 text-[11px] font-bold text-[#1E7330] hover:bg-[#2E9E44] hover:text-white transition"
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              {/* Live Categorized Results */}
              <div className="max-h-[58vh] overflow-y-auto p-4 sm:p-5 space-y-5">
                {/* Matching Courses */}
                {liveMatches.courses.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E7330] px-1">
                      Courses & Programs
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {liveMatches.courses.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => navigateAndClose(`/courses/${c.slug}`)}
                          className="shimmer-card flex items-center gap-3 rounded-2xl p-3 bg-white/80 hover:bg-white border border-[#2E9E44]/10 hover:border-[#2E9E44]/30 text-left transition"
                        >
                          <div className="h-10 w-10 rounded-xl bg-[#2E9E44] text-[#FFD447] flex items-center justify-center shrink-0">
                            <GraduationCap className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-extrabold text-[#162230] truncate">{c.title}</div>
                            <div className="text-[11px] text-[#667085] truncate">{c.classEligibility}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Matching Faculty */}
                {liveMatches.faculty.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E7330] px-1">
                      Our Gurus (Faculty)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {liveMatches.faculty.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => navigateAndClose(`/faculty/${f.id}`)}
                          className="shimmer-card flex items-center gap-3 rounded-2xl p-2.5 bg-white/80 hover:bg-white border border-[#2E9E44]/10 hover:border-[#2E9E44]/30 text-left transition"
                        >
                          <img src={f.imageUrl} alt={f.name} className="h-9 w-9 rounded-full object-cover shrink-0" />
                          <div className="min-w-0">
                            <div className="text-xs font-extrabold text-[#162230] truncate">{f.name}</div>
                            <div className="text-[11px] text-[#1E7330] font-semibold truncate">
                              {f.subject} • {f.experienceYears}+ yrs
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Pages & Test Series */}
                {(liveMatches.tests.length > 0 || liveMatches.pages.length > 0) && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E7330] px-1">
                      Tests & Quick Navigation
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {liveMatches.tests.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => navigateAndClose(`/test-series/${t.slug}`)}
                          className="flex items-center justify-between rounded-2xl px-3.5 py-2.5 bg-[#2E9E44]/5 hover:bg-[#2E9E44] hover:text-white text-left text-xs font-bold text-[#162230] transition"
                        >
                          <span className="truncate">{t.title}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 ml-2" />
                        </button>
                      ))}
                      {liveMatches.pages.map((p) => (
                        <button
                          key={p.href}
                          type="button"
                          onClick={() => navigateAndClose(p.href)}
                          className="flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 bg-white/80 hover:bg-white border border-[#2E9E44]/10 text-left text-xs font-bold text-[#162230] transition"
                        >
                          <p.icon className="h-4 w-4 text-[#1E7330] shrink-0" />
                          <span className="truncate">{p.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {liveMatches.courses.length === 0 &&
                  liveMatches.faculty.length === 0 &&
                  liveMatches.tests.length === 0 &&
                  liveMatches.pages.length === 0 && (
                    <div className="py-8 text-center space-y-2">
                      <Search className="h-7 w-7 text-[#1E7330] mx-auto" />
                      <div className="text-sm font-extrabold text-[#162230]">No direct match for “{searchQuery}”</div>
                      <button
                        type="button"
                        onClick={() => navigateAndClose(`/courses?search=${encodeURIComponent(searchQuery)}`)}
                        className="rounded-full bg-[#2E9E44] px-5 py-2 text-xs font-bold text-white"
                      >
                        Search Full Catalog →
                      </button>
                    </div>
                  )}
              </div>

              {/* Footer Hint */}
              <div className="px-5 py-2.5 bg-[#F8FAF8] border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-[#1E7330]" /> The Hind Guru Spotlight Search
                </span>
                <span>Press ESC to close • Enter for full results</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
