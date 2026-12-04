"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Phone,
  Search,
  UserCircle2,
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
  const [session, setSession] = useState<StoredSession | null>(null);

  useEffect(() => {
    setSession(getSavedSession());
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
    <header className="sticky top-0 z-50 w-full">
      {/* Top Info Strip from thehindguru.com */}
      <div className="bg-[#363C7A] text-white text-xs py-1.5 px-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 font-medium">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFD447] px-2.5 py-0.5 text-[11px] font-bold text-[#363C7A]">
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

      {/* Main Frosted Glass Navbar */}
      <nav className="glass-nav">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0">
            <BrandLogo className="h-10 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 text-sm font-semibold text-slate-700">
            <Link href="/" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
              Home
            </Link>

            <div className="relative group">
              <Link
                href="/courses"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition"
              >
                Courses <ChevronDown className="h-3.5 w-3.5" />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all absolute left-0 top-full pt-2 w-64">
                <div className="glass-card rounded-2xl p-2 flex flex-col gap-1">
                  <Link href="/courses?category=NEET" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 text-[#363C7A]">
                    NEET-UG (Medical)
                  </Link>
                  <Link href="/courses?category=IIT_JEE" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 text-[#363C7A]">
                    IIT-JEE (Mains & Advanced)
                  </Link>
                  <Link href="/courses?category=FOUNDATION" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 text-[#363C7A]">
                    Foundation (8th, 9th & 10th)
                  </Link>
                  <Link href="/courses?category=CUET_CLAT" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 text-[#363C7A]">
                    CUET & CLAT Coaching
                  </Link>
                  <Link href="/courses?category=UPSC" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 text-[#363C7A]">
                    UPSC Civil Services
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/test-series" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
              Test Series
            </Link>
            <Link href="/guru-shorts" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
              Guru Shorts
            </Link>
            <Link href="/video-gallery" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
              Reels
            </Link>
            <Link href="/gallery" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
              Gallery
            </Link>
            <Link href="/faculty" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition">
              Faculty
            </Link>

            <div className="relative group">
              <button
                type="button"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl hover:bg-[#363C7A]/10 hover:text-[#363C7A] transition"
              >
                Resources <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all absolute left-0 top-full pt-2 w-56">
                <div className="glass-card rounded-2xl p-2 flex flex-col gap-1">
                  <Link href="/live-classes" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10">
                    Live Classes Schedule
                  </Link>
                  <Link href="/study-materials" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10">
                    Study Materials & PYQs
                  </Link>
                  <Link href="/guru-connect" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10">
                    Guru Connect
                  </Link>
                  <Link href="/guru-quick-meet" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10">
                    Guru Quick Meet
                  </Link>
                  <Link href="/results" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10">
                    Results & Achievements
                  </Link>
                  <Link href="/about" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10">
                    About & Philosophy
                  </Link>
                  <Link href="/contact" className="px-3 py-2 rounded-xl hover:bg-[#363C7A]/10">
                    Contact & Campuses
                  </Link>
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
              className="p-2 rounded-xl border border-[#363C7A]/15 bg-white/70 text-[#363C7A] hover:bg-[#363C7A]/10 transition"
            >
              <Search className="h-4 w-4" />
            </button>

            {session ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href={dashboardHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#363C7A] text-white text-xs font-bold shadow-md hover:bg-[#242856] transition"
                >
                  <UserCircle2 className="h-4 w-4 text-[#FFD447]" />
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/70 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-xl border border-[#363C7A]/25 bg-white/70 text-xs font-bold text-[#363C7A] hover:bg-[#363C7A]/10 transition"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-xl bg-[#363C7A] text-white text-xs font-bold shadow-[0_8px_22px_rgba(54,60,122,0.35)] hover:bg-[#242856] transition"
                >
                  Join Now
                </Link>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle mobile menu"
              className="lg:hidden p-2 rounded-xl border border-[#363C7A]/15 bg-white/70 text-[#363C7A]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Inline Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#363C7A]/10 bg-white/90 px-4 py-3">
            <form onSubmit={handleSearch} className="mx-auto max-w-2xl flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search NEET, IIT-JEE, Knowledge Train, CUET, Foundation..."
                className="flex-1 rounded-xl border border-[#363C7A]/25 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#363C7A]"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#363C7A] px-5 py-2 text-sm font-bold text-white hover:bg-[#242856]"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#363C7A]/10 bg-white/95 backdrop-blur-xl px-4 py-4 space-y-2 text-sm font-semibold">
            {[
              ["Home", "/"],
              ["All Courses", "/courses"],
              ["Test Series", "/test-series"],
              ["Live Classes", "/live-classes"],
              ["Study Materials", "/study-materials"],
              ["Guru Shorts", "/guru-shorts"],
              ["Video Reels Gallery", "/video-gallery"],
              ["Photo Gallery", "/gallery"],
              ["Guru AI", "/guru-ai"],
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
                className="block rounded-xl px-3 py-2 text-slate-700 hover:bg-[#363C7A]/10 hover:text-[#363C7A]"
              >
                {label}
              </Link>
            ))}
            <div className="pt-2 flex gap-2">
              <Link
                href={session ? dashboardHref : "/login"}
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded-xl border border-[#363C7A]/25 py-2.5 text-[#363C7A]"
              >
                {session ? "Dashboard" : "Login"}
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center rounded-xl bg-[#363C7A] py-2.5 text-white"
              >
                Join Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
