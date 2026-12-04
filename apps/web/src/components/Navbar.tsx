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
      {/* Top Info Strip matching thehindguru.com */}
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

      {/* Floating Rounded Liquid Glass Navbar matching cause.shaagird.org + thehindguru.com Menu */}
      <div className={`px-3 sm:px-6 transition-all duration-300 ${scrolled ? "pt-1.5" : "pt-2.5"}`}>
        <nav className="glass-nav-pill pointer-events-auto mx-auto max-w-[1440px] rounded-[28px] px-4 sm:px-6">
          <div className="h-[68px] flex items-center justify-between gap-3">
            <Link href="/" className="shrink-0">
              <BrandLogo className="h-10 w-auto" />
            </Link>

            {/* Exact Menu from thehindguru.com: Home, About Us, Courses, Faculty, Gallery, Test Series, Contact */}
            <div className="hidden xl:flex items-center gap-0.5 text-[13.5px] font-semibold text-[#162230]">
              <Link href="/" className="px-3 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
                Home
              </Link>

              {/* About Us Dropdown */}
              <div className="relative group">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition"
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
                    <Link href="/results" className="shimmer-card block rounded-xl px-3.5 py-2.5 bg-white/60 hover:bg-white text-xs font-bold text-[#162230]">
                      Results & Achievements
                    </Link>
                  </div>
                </div>
              </div>

              {/* Courses Mega-Menu (NEET, UPSC, JEE, Foundation, CUET & CLAT) */}
              <div className="relative group">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition"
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
                          <div className="h-9 w-9 rounded-full bg-[#363C7A]/10 text-[#363C7A] flex items-center justify-center shrink-0">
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

              <Link href="/faculty" className="px-3 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
                Faculty
              </Link>

              {/* Gallery Dropdown (Photo Gallery + Video Gallery Reels) */}
              <div className="relative group">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition"
                >
                  Gallery <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                </Link>
                <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2.5 w-60">
                  <div className="glass-card rounded-2xl p-2.5 space-y-1.5">
                    <Link href="/gallery" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                      <ImageIcon className="h-4 w-4 text-[#363C7A]" /> Photo Gallery
                    </Link>
                    <Link href="/video-gallery" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                      <Play className="h-4 w-4 text-[#363C7A]" /> Video Gallery (Reels)
                    </Link>
                    <Link href="/guru-shorts" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                      <Video className="h-4 w-4 text-[#363C7A]" /> Guru Shorts
                    </Link>
                  </div>
                </div>
              </div>

              {/* Old Paper / Test Series & Ecosystem Dropdown */}
              <div className="relative group">
                <Link
                  href="/test-series"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition"
                >
                  Old Paper & Tests <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                </Link>
                <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute right-0 top-full pt-2.5 w-64">
                  <div className="glass-card rounded-2xl p-2.5 space-y-1.5">
                    <Link href="/test-series/iit-jee-mains-sprint-demo-01" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                      <FileText className="h-4 w-4 text-[#363C7A]" /> IIT Test Series
                    </Link>
                    <Link href="/test-series/neet-grand-mock-demo-01" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                      <FileText className="h-4 w-4 text-[#363C7A]" /> NEET Test Series
                    </Link>
                    <Link href="/study-materials" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                      <BookOpen className="h-4 w-4 text-[#363C7A]" /> Study Materials & Old Papers
                    </Link>
                    <Link href="/live-classes" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                      <Video className="h-4 w-4 text-[#363C7A]" /> Live Classes
                    </Link>
                    <Link href="/guru-connect" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                      <MessageSquare className="h-4 w-4 text-[#363C7A]" /> Guru Connect
                    </Link>
                    <Link href="/guru-quick-meet" className="shimmer-card flex items-center gap-2.5 rounded-xl px-3.5 py-2 bg-white/65 hover:bg-white text-xs font-bold text-[#162230]">
                      <Calendar className="h-4 w-4 text-[#363C7A]" /> Quick Meet
                    </Link>
                  </div>
                </div>
              </div>

              <Link href="/contact" className="px-3 py-2 rounded-full hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
                Contact
              </Link>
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
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#363C7A] text-white text-xs font-bold shadow-md hover:bg-[#242856] transition"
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
                    className="px-4 py-2 rounded-full border border-[#363C7A]/20 bg-white/75 text-xs font-bold text-[#363C7A] hover:bg-white transition"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="px-4 py-2 rounded-full bg-[#363C7A] text-white text-xs font-bold shadow-[0_10px_24px_rgba(54,60,122,0.34)] hover:bg-[#242856] transition"
                  >
                    Apply Now
                  </Link>
                </div>
              )}

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle mobile menu"
                className="xl:hidden p-2.5 rounded-full border border-[#363C7A]/15 bg-white/80 text-[#363C7A]"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="border-t border-[#363C7A]/10 py-3">
              <form onSubmit={handleSearch} className="mx-auto max-w-2xl flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search NEET, IIT-JEE, Knowledge Train, CUET, Foundation..."
                  className="flex-1 rounded-full border border-[#363C7A]/20 bg-white px-5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#363C7A]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#363C7A] px-6 py-2 text-sm font-bold text-white hover:bg-[#242856]"
                >
                  Search
                </button>
              </form>
            </div>
          )}

          {mobileOpen && (
            <div className="xl:hidden border-t border-[#363C7A]/10 py-3 space-y-1 text-sm font-semibold">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Philosophy", "/philosophy"],
                ["Courses (NEET, JEE, Foundation, CUET)", "/courses"],
                ["Faculty", "/faculty"],
                ["Photo Gallery", "/gallery"],
                ["Video Gallery (Reels)", "/video-gallery"],
                ["Old Paper & Test Series", "/test-series"],
                ["Live Classes", "/live-classes"],
                ["Study Materials", "/study-materials"],
                ["Guru Connect", "/guru-connect"],
                ["Quick Meet", "/guru-quick-meet"],
                ["Contact", "/contact"],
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
                  className="flex-1 text-center rounded-full border border-[#363C7A]/25 py-2 text-[#363C7A]"
                >
                  {session ? "Dashboard" : "Login"}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-full bg-[#363C7A] py-2 text-white"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
