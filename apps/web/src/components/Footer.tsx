"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, Sparkles } from "lucide-react";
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
    <footer className="mt-8 px-3 sm:px-6 pb-6">
      <div className="glass-card mx-auto max-w-[1440px] rounded-[32px] overflow-hidden border border-white/80">
        {/* Top Accent Line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#363C7A] via-[#0879CE] to-[#FFD447]" />

        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Brand, Vision, Socials & Quick Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo className="h-11 w-auto" />
            </Link>
            <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">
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
                  className="rounded-full bg-[#363C7A]/8 border border-[#363C7A]/15 px-3 py-1.5 text-[11px] font-bold text-[#363C7A] hover:bg-[#363C7A] hover:text-white transition"
                >
                  {name}
                </a>
              ))}
            </div>

            {/* Compact Scholarship / Newsletter Strip filling vertical rhythm cleanly */}
            <div className="rounded-2xl bg-[#363C7A]/[0.05] border border-[#363C7A]/12 p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#363C7A]">
                <Sparkles className="h-3.5 w-3.5 text-[#FFD447]" /> Admission & Scholarship Alerts
              </div>
              {subscribed ? (
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#159B72]">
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
                    className="flex-1 min-w-0 rounded-full border border-[#363C7A]/20 bg-white px-3.5 py-1.5 text-xs text-[#162230] focus:outline-none focus:ring-2 focus:ring-[#363C7A]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe for updates"
                    className="rounded-full bg-[#363C7A] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#242856] transition inline-flex items-center gap-1"
                  >
                    Join <ArrowRight className="h-3 w-3 text-[#FFD447]" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#363C7A] mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#475467]">
              <li><Link href="/" className="hover:text-[#363C7A] transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#363C7A] transition">About Us</Link></li>
              <li><Link href="/philosophy" className="hover:text-[#363C7A] transition">Philosophy</Link></li>
              <li><Link href="/faculty" className="hover:text-[#363C7A] transition">Our Gurus (Faculty)</Link></li>
              <li><Link href="/gallery" className="hover:text-[#363C7A] transition">Photo Gallery</Link></li>
              <li><Link href="/video-gallery" className="hover:text-[#363C7A] transition">Video Gallery (Reels)</Link></li>
              <li><Link href="/results" className="hover:text-[#363C7A] transition">Results & Achievers</Link></li>
              <li><Link href="/contact" className="hover:text-[#363C7A] transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Courses */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#363C7A] mb-3.5">
              Programs
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#475467]">
              <li><Link href="/courses?category=NEET" className="hover:text-[#363C7A] transition">NEET-UG Medical</Link></li>
              <li><Link href="/courses?category=IIT_JEE" className="hover:text-[#363C7A] transition">IIT-JEE (Mains & Adv)</Link></li>
              <li><Link href="/courses?category=FOUNDATION" className="hover:text-[#363C7A] transition">Foundation (8th–10th)</Link></li>
              <li><Link href="/courses?category=CUET_CLAT" className="hover:text-[#363C7A] transition">CUET & CLAT</Link></li>
              <li><Link href="/courses?category=UPSC" className="hover:text-[#363C7A] transition">UPSC Civil Services</Link></li>
              <li><Link href="/test-series" className="hover:text-[#363C7A] transition">IIT & NEET Test Series</Link></li>
              <li><Link href="/study-materials" className="hover:text-[#363C7A] transition">Old Papers & Notes</Link></li>
              <li><Link href="/live-classes" className="hover:text-[#363C7A] transition">Live Classes</Link></li>
            </ul>
          </div>

          {/* Column 4: Head Office, Verified Phones & Branches */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#363C7A]">
              Head Office & Campuses
            </h3>

            <div className="rounded-2xl bg-white/75 border border-[#363C7A]/12 p-3.5 space-y-2.5 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#363C7A] shrink-0 mt-0.5" />
                <div>
                  <div className="font-extrabold text-[#162230]">Head Office — Okhla, New Delhi</div>
                  <div className="text-[#667085] leading-relaxed">
                    {HIND_GURU_SITE_DATA.contact.headOffice.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#363C7A] shrink-0 mt-0.5" />
                <div className="flex flex-wrap gap-x-3 gap-y-1 font-bold text-[#363C7A]">
                  <a href="tel:+919206961786" className="hover:underline">(+91) 9206 961 786</a>
                  <a href="tel:+919206962786" className="hover:underline">(+91) 9206 962 786</a>
                  <a href="tel:+919206963786" className="hover:underline">(+91) 9206 963 786</a>
                  <a href="tel:+917982602480" className="hover:underline">(+91) 7982 602 480</a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#363C7A] shrink-0" />
                <a href="mailto:info@thehindguru.com" className="font-bold text-[#363C7A] hover:underline">
                  info@thehindguru.com
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-[#363C7A]/[0.05] border border-[#363C7A]/12 p-3.5 space-y-1 text-[11px] text-[#475467]">
              <div className="font-extrabold text-[#363C7A] uppercase tracking-wider text-[10px]">
                Branch Offices
              </div>
              <div>• Radiance Building, D-307, Abul Fazal Enclave, Jamia Nagar, Okhla</div>
              <div>• VR Academy, E-92, South Ex Part 1, New Delhi - 110049</div>
              <div>
                • The Hind Guru International School, Garhi Pukhta, Shamli (U.P.) •{" "}
                <a href="tel:+919411030726" className="font-bold text-[#363C7A] hover:underline">
                  (+91) 9411 030 726
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Strip matching the glass theme + right clearance for floating Guru AI */}
        <div className="border-t border-[#363C7A]/10 bg-[#363C7A]/[0.04] py-4 px-5 sm:px-8 pr-6 lg:pr-56 text-xs text-[#667085]">
          <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-semibold text-[#162230]">
              © {new Date().getFullYear()} THE HIND GURU ACADEMY. All Rights Reserved.
            </p>
            <div className="flex flex-wrap items-center gap-4 font-semibold text-[#363C7A]">
              <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
              <Link href="/terms" className="hover:underline">Terms & Conditions</Link>
              <Link href="/faq" className="hover:underline">FAQs</Link>
              <Link href="/contact" className="hover:underline">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
