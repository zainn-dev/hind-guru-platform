"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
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
    <footer className="w-full mt-12 bg-gradient-to-br from-[#14532D] via-[#1B6B30] to-[#0E3B1F] text-white border-t border-green-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Column 1: Brand, Vision, Socials & Alerts */}
        <div className="col-span-2 lg:col-span-4 space-y-4">
          <Link href="/" className="inline-block">
            <BrandLogo white className="h-11 w-auto" />
          </Link>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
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
                className="rounded-full bg-white/10 border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#FFD447] hover:text-[#1E7330] transition"
              >
                {name}
              </a>
            ))}
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFD447]">
              <Mail className="h-3.5 w-3.5" /> Admission & Scholarship Alerts
            </div>
            {subscribed ? (
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFD447]">
                <CheckCircle2 className="h-4 w-4" /> Subscribed! We’ll notify you on upcoming batches.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-1.5">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="flex-1 min-w-0 rounded-full border border-white/25 bg-white/95 px-3.5 py-1.5 text-xs text-[#162230] placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#FFD447]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe for updates"
                  className="rounded-full bg-[#FFD447] px-3.5 py-1.5 text-xs font-extrabold text-[#1E7330] hover:brightness-95 transition inline-flex items-center gap-1"
                >
                  Join <ArrowRight className="h-3 w-3" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="col-span-1 lg:col-span-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FFD447] mb-3.5">
            Quick Links
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-white/85">
            <li><Link href="/" className="hover:text-[#FFD447] transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-[#FFD447] transition">About Us</Link></li>
            <li><Link href="/philosophy" className="hover:text-[#FFD447] transition">Philosophy</Link></li>
            <li><Link href="/faculty" className="hover:text-[#FFD447] transition">Our Gurus (Faculty)</Link></li>
            <li><Link href="/gallery" className="hover:text-[#FFD447] transition">Photo Gallery</Link></li>
            <li><Link href="/video-gallery" className="hover:text-[#FFD447] transition">Video Gallery (Reels)</Link></li>
            <li><Link href="/results" className="hover:text-[#FFD447] transition">Results & Achievers</Link></li>
            <li><Link href="/contact" className="hover:text-[#FFD447] transition">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 3: Programs */}
        <div className="col-span-1 lg:col-span-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FFD447] mb-3.5">
            Programs
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-white/85">
            <li><Link href="/courses?category=NEET" className="hover:text-[#FFD447] transition">NEET-UG Medical</Link></li>
            <li><Link href="/courses?category=IIT_JEE" className="hover:text-[#FFD447] transition">IIT-JEE (Mains & Adv)</Link></li>
            <li><Link href="/courses?category=FOUNDATION" className="hover:text-[#FFD447] transition">Foundation (8th–10th)</Link></li>
            <li><Link href="/courses?category=CUET_CLAT" className="hover:text-[#FFD447] transition">CUET & CLAT</Link></li>
            <li><Link href="/courses?category=UPSC" className="hover:text-[#FFD447] transition">UPSC Civil Services</Link></li>
            <li><Link href="/test-series" className="hover:text-[#FFD447] transition">IIT & NEET Test Series</Link></li>
            <li><Link href="/study-materials" className="hover:text-[#FFD447] transition">Old Papers & Notes</Link></li>
            <li><Link href="/live-classes" className="hover:text-[#FFD447] transition">Live Classes</Link></li>
          </ul>
        </div>

        {/* Column 4: Head Office, Verified Phones & Branches */}
        <div className="col-span-2 lg:col-span-4 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FFD447]">
            Head Office & Campuses
          </h3>

          <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 space-y-2.5 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#FFD447] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-white">Head Office & Girls Campus — Okhla, Delhi</div>
                <div className="text-white/80 leading-relaxed">
                  {HIND_GURU_SITE_DATA.contact.headOffice.address}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 text-[#FFD447] shrink-0 mt-0.5" />
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 font-semibold text-white">
                <a href="tel:+919206961786" className="hover:text-[#FFD447] transition">(+91) 9206 961 786</a>
                <a href="tel:+919206962786" className="hover:text-[#FFD447] transition">(+91) 9206 962 786</a>
                <a href="tel:+919206963786" className="hover:text-[#FFD447] transition">(+91) 9206 963 786</a>
                <a href="tel:+917982602480" className="hover:text-[#FFD447] transition">(+91) 7982 602 480</a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#FFD447] shrink-0" />
              <a href="mailto:info@thehindguru.com" className="font-semibold text-white hover:text-[#FFD447] transition">
                info@thehindguru.com
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 space-y-1 text-[11px] text-white/85">
            <div className="font-bold text-[#FFD447] uppercase tracking-wider text-[10px]">
              Campuses & Branches (8 Centres)
            </div>
            <div>• Boys Campus: D-307, Radiance Building, Near Al-Shifa Hospital, Okhla</div>
            <div>• Jamia Hamdard Univ. Campus (Admin Bldg) • Campus 3: Joga Bai, Okhla</div>
            <div>
              • Shamli School (CBSE Aff. 2132036) • Didauli • Meerut • Saharanpur • Kanpur • Budaun •{" "}
              <a href="tel:+919411030726" className="font-bold text-white hover:text-[#FFD447]">
                (+91) 9411 030 726
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Bottom Legal Bar */}
      <div className="border-t border-white/15 bg-black/20 py-4 px-4 sm:px-6 lg:px-8 lg:pr-56 text-xs text-white/80">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-2.5 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5">
            <p>© {new Date().getFullYear()} THE HIND GURU ACADEMY. All Rights Reserved.</p>
            <span className="hidden sm:inline text-white/30">•</span>
            <p className="text-white/85">
              Design by <span className="font-bold text-[#FFD447]">Gravitasss Pvt. Ltd.</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#FFD447] transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#FFD447] transition">Terms & Conditions</Link>
            <Link href="/faq" className="hover:text-[#FFD447] transition">FAQs</Link>
            <Link href="/contact" className="hover:text-[#FFD447] transition">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
