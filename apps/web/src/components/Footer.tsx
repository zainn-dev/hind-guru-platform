"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileDown, Mail, MapPin, Phone } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer className="w-full mt-12 bg-white text-[#1E7330] border-t-4 border-[#2E9E44] shadow-[0_-4px_20px_rgba(15,23,42,0.04)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Column 1: Brand, Vision, Socials & Alerts */}
        <div className="col-span-2 lg:col-span-4 space-y-4">
          <Link href="/" className="inline-block">
            <BrandLogo className="h-10 w-auto" />
          </Link>
          <p className="text-xs sm:text-sm text-[#1E7330]/85 leading-relaxed">
            {HIND_GURU_SITE_DATA.about.vision}
          </p>

          <div className="flex flex-wrap gap-1.5 text-xs">
            {[
              ["Facebook", HIND_GURU_SITE_DATA.contact.socials.facebook],
              ["Instagram", HIND_GURU_SITE_DATA.contact.socials.instagram],
              ["YouTube", HIND_GURU_SITE_DATA.contact.socials.youtube],
              ["Twitter", HIND_GURU_SITE_DATA.contact.socials.twitter],
              ["Telegram", HIND_GURU_SITE_DATA.contact.socials.telegram],
            ].map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#ECF8EE] border border-[#BBF7D0] px-3 py-1.5 text-[11px] font-bold text-[#1E7330] hover:bg-[#2E9E44] hover:text-white transition"
              >
                {name}
              </a>
            ))}
          </div>

          <div className="rounded-2xl bg-[#F8FAF8] border border-slate-200 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1E7330]">
                <Mail className="h-3.5 w-3.5 text-[#2E9E44]" /> Admission &amp; HGST Alerts
              </div>
              <a
                href="/docs/hind-guru-prospectus-2026.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#2E9E44] hover:underline"
              >
                <FileDown className="h-3 w-3" /> Brochure 2026
              </a>
            </div>
            {subscribed ? (
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E7330]">
                <CheckCircle2 className="h-4 w-4 text-[#2E9E44]" /> Subscribed! We’ll notify you on upcoming batches.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-1.5">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="flex-1 min-w-0 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2E9E44]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe for updates"
                  className="rounded-full bg-[#2E9E44] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#1E7330] transition inline-flex items-center gap-1"
                >
                  Join <ArrowRight className="h-3 w-3" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="col-span-1 lg:col-span-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1E7330] mb-3.5 pb-1 border-b border-[#BBF7D0] inline-block">
            Quick Links
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm font-semibold text-[#1E7330]/90">
            <li><Link href="/" className="hover:text-[#2E9E44] hover:underline transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-[#2E9E44] hover:underline transition">About Us</Link></li>
            <li><Link href="/philosophy" className="hover:text-[#2E9E44] hover:underline transition">Philosophy</Link></li>
            <li><Link href="/faculty" className="hover:text-[#2E9E44] hover:underline transition">Academic Faculty</Link></li>
            <li><Link href="/results" className="hover:text-[#2E9E44] hover:underline transition">Results 2026</Link></li>
            <li><Link href="/gallery" className="hover:text-[#2E9E44] hover:underline transition">Photo Gallery</Link></li>
            <li><Link href="/video-gallery" className="hover:text-[#2E9E44] hover:underline transition">Video Gallery</Link></li>
            <li>
              <a
                href="/docs/hind-guru-prospectus-2026.pdf"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#2E9E44] hover:underline transition font-bold"
              >
                Prospectus 2026 PDF
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Programs */}
        <div className="col-span-1 lg:col-span-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1E7330] mb-3.5 pb-1 border-b border-[#BBF7D0] inline-block">
            Programs
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm font-semibold text-[#1E7330]/90">
            <li><Link href="/courses?category=NEET" className="hover:text-[#2E9E44] hover:underline transition">NEET-UG Medical</Link></li>
            <li><Link href="/courses?category=IIT_JEE" className="hover:text-[#2E9E44] hover:underline transition">IIT-JEE (Mains &amp; Adv)</Link></li>
            <li><Link href="/courses?category=FOUNDATION" className="hover:text-[#2E9E44] hover:underline transition">Foundation (8th–10th)</Link></li>
            <li><Link href="/courses?category=CUET_CLAT" className="hover:text-[#2E9E44] hover:underline transition">CUET &amp; CLAT</Link></li>
            <li><Link href="/courses?category=UPSC" className="hover:text-[#2E9E44] hover:underline transition">UPSC Civil Services</Link></li>
            <li><Link href="/test-series" className="hover:text-[#2E9E44] hover:underline transition">IIT &amp; NEET Test Series</Link></li>
            <li><Link href="/study-materials" className="hover:text-[#2E9E44] hover:underline transition">Old Papers &amp; Notes</Link></li>
            <li><Link href="/live-classes" className="hover:text-[#2E9E44] hover:underline transition">Live Classes</Link></li>
          </ul>
        </div>

        {/* Column 4: Head Office, Verified Phones & Branches */}
        <div className="col-span-2 lg:col-span-4 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1E7330] pb-1 border-b border-[#BBF7D0] inline-block">
            Head Office &amp; Campuses
          </h3>

          <div className="rounded-2xl bg-[#F8FAF8] border border-slate-200 p-3.5 space-y-2.5 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#2E9E44] shrink-0 mt-0.5" />
              <div>
                <div className="font-extrabold text-[#1E7330]">Head Office &amp; Girls Campus — Okhla, Delhi</div>
                <div className="text-[#1E7330]/80 leading-relaxed">
                  {HIND_GURU_SITE_DATA.contact.headOffice.address}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 text-[#2E9E44] shrink-0 mt-0.5" />
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 font-bold text-[#1E7330]">
                <a href="tel:+919206961786" className="hover:text-[#2E9E44] transition">(+91) 9206 961 786</a>
                <a href="tel:+919206962786" className="hover:text-[#2E9E44] transition">(+91) 9206 962 786</a>
                <a href="tel:+919206963786" className="hover:text-[#2E9E44] transition">(+91) 9206 963 786</a>
                <a href="tel:+919355898909" className="hover:text-[#2E9E44] transition">(+91) 9355 898 909</a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#2E9E44] shrink-0" />
              <a href="mailto:info@thehindguru.com" className="font-bold text-[#1E7330] hover:text-[#2E9E44] transition">
                info@thehindguru.com
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-[#ECF8EE] border border-[#BBF7D0] p-3.5 space-y-1 text-[11px] text-[#1E7330]">
            <div className="font-extrabold text-[#14532D] uppercase tracking-wider text-[10px]">
              Campuses &amp; Branches (8 Centres)
            </div>
            <div>• Boys Campus: D-307, Radiance Building, Near Al-Shifa Hospital, Okhla</div>
            <div>• Jamia Hamdard Univ. Campus (Admin Bldg) • Campus 3: Joga Bai, Okhla</div>
            <div>
              • Shamli School (CBSE Aff. 2132036) • Didauli • Meerut • Saharanpur • Kanpur • Budaun •{" "}
              <a href="tel:+919411030726" className="font-extrabold text-[#14532D] hover:underline">
                (+91) 9411 030 726
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Bottom Legal Bar */}
      <div className="border-t border-slate-200 bg-[#F8FAF8] py-4 px-4 sm:px-6 lg:px-8 lg:pr-56 text-xs text-[#1E7330]">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-2.5 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 font-semibold">
            <p>© {new Date().getFullYear()} THE HIND GURU ACADEMY. All Rights Reserved.</p>
            <span className="hidden sm:inline text-[#2E9E44]/40">•</span>
            <p>
              Design by <span className="font-extrabold text-[#14532D]">Gravitasss Pvt. Ltd.</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 font-bold">
            <Link href="/privacy-policy" className="hover:text-[#2E9E44] transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#2E9E44] transition">Terms &amp; Conditions</Link>
            <Link href="/faq" className="hover:text-[#2E9E44] transition">FAQs</Link>
            <Link href="/contact" className="hover:text-[#2E9E44] transition">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
