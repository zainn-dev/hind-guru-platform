"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  ChevronDown,
  FileText,
  GraduationCap,
  Image as ImageIcon,
  Menu,
  MessageSquare,
  Phone,
  Play,
  Search,
  UserCircle2,
  Video,
  X,
} from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { BrandLogo } from "./BrandLogo";
import { getSavedSession, saveSession, type StoredSession } from "../lib/webClient";

export function Navbar() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [session, setSession] = useState<StoredSession | null>(null);

  useEffect(() => {
    setSession(getSavedSession());
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    router.push(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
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
    <header className="sticky top-0 z-50 w-full pointer-events-none">
      {/* Top Info Strip */}
      <div className="bg-[#363C7A] text-white text-xs py-1.5 px-4 pointer-events-auto">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 font-medium">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFD447] px-2.5 py-0.5 text-[11px] font-extrabold text-[#363C7A]">
              ADMISSION OPEN
            </span>
            <span className="hidden sm:inline text-white/90">
              {HIND_GURU_SITE_DATA.brand.scholarshipBanner}
            </span>
          </div>
          <div className="flex items-center gap-4 text-white/90">
            <a href="tel:+919206961786" className="inline-flex items-center gap-1 hover:text-[#FFD447] transition">
              <Phone className="h-3.5 w-3.5" /> +91-9206961786
            </a>
            <a href="mailto:info@thehindguru.com" className="hidden md:inline hover:text-[#FFD447] transition">
              info@thehindguru.com
            </a>
          </div>
        </div>
      </div>

      {/* cause.shaagird.org-inspired Floating Rounded Liquid Glass Navbar */}
      <div className={`px-3 sm:px-6 transition-all duration-300 ${scrolled ? "pt-2" : "pt-3.5"}`}>
        <nav className="glass-nav-pill pointer-events-auto mx-auto max-w-[1440px] rounded-[28px] px-4 sm:px-7">
          <div className="h-[72px] flex items-center justify-between gap-4">
            <Link href="/" className="shrink-0">
              <BrandLogo className="h-11 w-auto" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1 text-[14px] font-semibold text-[#162230]">
              <Link href="/" className="px-3.5 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
                Home
              </Link>

              {/* Courses Mega-Menu */}
              <div className="relative group">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition"
                >
                  Courses <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                </Link>
                <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-3 w-[480px]">
                  <div className="glass-card rounded-[24px] p-4 space-y-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { title: "NEET-UG Medical", sub: "1-Yr, 2-Yr & Crash", href: "/courses?category=NEET", icon: Award },
                        { title: "IIT-JEE Mains & Adv", sub: "Physics, Chem & Maths", href: "/courses?category=IIT_JEE", icon: GraduationCap },
                        { title: "Foundation 8th–10th", sub: "AMU/JMI & Olympiads", href: "/courses?category=FOUNDATION", icon: BookOpen },
                        { title: "CUET, CLAT & UPSC", sub: "DU, 22 NLUs & CSE", href: "/courses?category=CUET_CLAT", icon: FileText },
                      ].map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="shimmer-card flex items-start gap-3 rounded-2xl p-3 bg-white/60 hover:bg-white/90 transition"
                        >
                          <div className="h-10 w-10 rounded-full bg-[#363C7A]/10 text-[#363C7A] flex items-center justify-center shrink-0">
                            <item.icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-xs font-extrabold text-[#162230]">{item.title}</div>
                            <div className="text-[11px] text-[#667085]">{item.sub}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="rounded-2xl bg-[#363C7A]/10 p-3 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-extrabold text-[#363C7A]">Up to 90% Scholarship Open</div>
                        <div className="text-[11px] text-[#667085]">The Knowledge Train & Classroom Batches</div>
                      </div>
                      <Link
                        href="/courses"
                        className="inline-flex items-center gap-1 rounded-xl bg-[#363C7A] px-3.5 py-2 text-xs font-bold text-white"
                      >
                        All Courses <ArrowRight className="h-3.5 w-3.5 text-[#FFD447]" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/test-series" className="px-3.5 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
                Test Series
              </Link>
              <Link href="/video-gallery" className="px-3.5 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
                Reels
              </Link>
              <Link href="/gallery" className="px-3.5 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
                Gallery
              </Link>
              <Link href="/faculty" className="px-3.5 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
                Faculty
              </Link>

              {/* Resources Mega-Menu */}
              <div className="relative group">
                <button
                  type="button"
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition"
                >
                  Resources <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                </button>
                <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute right-0 top-full pt-3 w-[440px]">
                  <div className="glass-card rounded-[24px] p-4 grid grid-cols-2 gap-2">
                    {[
                      { label: "Live Classes", href: "/live-classes", icon: Video },
                      { label: "Study Materials", href: "/study-materials", icon: FileText },
                      { label: "Guru Shorts", href: "/guru-shorts", icon: Play },
                      { label: "Photo Gallery", href: "/gallery", icon: ImageIcon },
                      { label: "Guru Connect", href: "/guru-connect", icon: MessageSquare },
                      { label: "Quick Meet", href: "/guru-quick-meet", icon: Calendar },
                      { label: "Results & Toppers", href: "/results", icon: Award },
                      { label: "About & Contact", href: "/about", icon: BookOpen },
                    ].map((r) => (
                      <Link
                        key={r.href}
                        href={r.href}
                        className="shimmer-card flex items-center gap-2.5 rounded-xl px-3 py-2.5 bg-white/60 hover:bg-white text-xs font-bold text-[#162230]"
                      >
                        <r.icon className="h-4 w-4 text-[#363C7A]" />
                        <span>{r.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search courses"
                className="p-2.5 rounded-full border border-[#363C7A]/15 bg-white/75 text-[#363C7A] hover:bg-white transition"
              >
                <Search className="h-4 w-4" />
              </button>

              {session ? (
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    href={dashboardHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#363C7A] text-white text-xs font-bold shadow-md hover:bg-[#242856] transition"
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
                    className="px-4 py-2.5 rounded-full border border-[#363C7A]/20 bg-white/75 text-xs font-bold text-[#363C7A] hover:bg-white transition"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="px-5 py-2.5 rounded-full bg-[#363C7A] text-white text-xs font-bold shadow-[0_10px_24px_rgba(54,60,122,0.34)] hover:bg-[#242856] transition"
                  >
                    Join Now
                  </Link>
                </div>
              )}

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle mobile menu"
                className="lg:hidden p-2.5 rounded-full border border-[#363C7A]/15 bg-white/80 text-[#363C7A]"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Inline Search Bar */}
          {searchOpen && (
            <div className="border-t border-[#363C7A]/10 py-3">
              <form onSubmit={handleSearch} className="mx-auto max-w-2xl flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search NEET, IIT-JEE, Knowledge Train, CUET, Foundation..."
                  className="flex-1 rounded-full border border-[#363C7A]/20 bg-white px-5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#363C7A]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#363C7A] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#242856]"
                >
                  Search
                </button>
              </form>
            </div>
          )}

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="lg:hidden border-t border-[#363C7A]/10 py-4 space-y-1.5 text-sm font-semibold">
              {[
                ["Home", "/"],
                ["All Courses", "/courses"],
                ["Test Series", "/test-series"],
                ["Live Classes", "/live-classes"],
                ["Study Materials", "/study-materials"],
                ["Guru Shorts", "/guru-shorts"],
                ["Video Reels Gallery", "/video-gallery"],
                ["Photo Gallery", "/gallery"],
                ["Guru Connect", "/guru-connect"],
                ["Guru Quick Meet", "/guru-quick-meet"],
                ["Faculty", "/faculty"],
                ["About & Philosophy", "/about"],
                ["Contact & Campuses", "/contact"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href!}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-2xl px-3.5 py-2 text-[#162230] hover:bg-[#363C7A]/10 hover:text-[#363C7A]"
                >
                  {label}
                </Link>
              ))}
              <div className="pt-2 flex gap-2">
                <Link
                  href={session ? dashboardHref : "/login"}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-full border border-[#363C7A]/25 py-2.5 text-[#363C7A]"
                >
                  {session ? "Dashboard" : "Login"}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-full bg-[#363C7A] py-2.5 text-white"
                >
                  Join Now
                </Link>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
