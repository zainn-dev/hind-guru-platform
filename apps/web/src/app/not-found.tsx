import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Phone } from "lucide-react";
import { Doodle } from "../components/illustrations/Doodles";
import { getSiteInfo } from "../lib/server/siteContent";
import { telHref } from "../lib/siteContent";

export default async function NotFound() {
  const info = await getSiteInfo();
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Doodle name="plane" className="absolute left-[12%] top-16 h-12 w-12 text-[#01202B]/50 dd-float" />
        <Doodle name="sparkle" className="absolute right-[18%] top-20 h-6 w-6 text-[#FFD447] dd-twinkle" />
        <Doodle name="atom" className="absolute right-[8%] bottom-16 h-16 w-16 text-[#2E9E44]/30 dd-spin" />
        <Doodle name="squiggle" className="absolute left-[8%] bottom-20 h-10 w-16 text-[#2E9E44]/40" />
        <Doodle name="star" className="absolute left-[30%] bottom-10 h-5 w-5 text-[#FFD447] dd-twinkle" />
      </div>

      <div className="container-page relative py-20 sm:py-28 text-center">
        <div className="mx-auto max-w-lg space-y-5">
          <div className="flex items-center justify-center gap-2 text-7xl sm:text-8xl font-extrabold text-[#01202B] font-display">
            <span>4</span>
            <span className="relative inline-flex h-[0.85em] w-[0.85em] items-center justify-center rounded-full bg-[#FFD447]">
              <Doodle name="book" className="h-[0.55em] w-[0.55em] text-[#14532D] dd-wiggle" />
            </span>
            <span>4</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#01202B]">Oops! This page skipped class.</h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/" className="btn-primary">
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>
            <Link href="/courses" className="btn-secondary">
              <BookOpen className="h-4 w-4" /> Explore Courses
            </Link>
            <a href={telHref(info.phones[0] ?? "")} className="btn-secondary">
              <Phone className="h-4 w-4" /> Call Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
