"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Facebook,
  FileDown,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
  Youtube,
} from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { BrandLogo } from "./BrandLogo";
import { PencilGlyph } from "./illustrations/Pencil";

const PROSPECTUS_PDF = "/docs/hind-guru-prospectus-2026.pdf";

const QUICK_LINKS: Array<[string, string]> = [
  ["About Us", "/about"],
  ["Our Philosophy", "/philosophy"],
  ["Academic Faculty", "/faculty"],
  ["Results & Achievers", "/results"],
  ["Photo Gallery", "/gallery"],
  ["HGST Scholarship", "/scholarship"],
  ["FAQs", "/faq"],
];

const PROGRAM_LINKS: Array<[string, string]> = [
  ["NEET-UG Medical", "/courses?category=NEET"],
  ["IIT-JEE (Mains & Adv.)", "/courses?category=IIT_JEE"],
  ["Foundation (8th–10th)", "/courses?category=FOUNDATION"],
  ["CUET & CLAT", "/courses?category=CUET_CLAT"],
  ["UPSC Civil Services", "/courses?category=UPSC"],
  ["Test Series", "/test-series"],
  ["Study Materials & PYQs", "/study-materials"],
  ["Live Classes", "/live-classes"],
];

const SOCIALS = [
  { name: "Facebook", url: HIND_GURU_SITE_DATA.contact.socials.facebook, icon: Facebook },
  { name: "Instagram", url: HIND_GURU_SITE_DATA.contact.socials.instagram, icon: Instagram },
  { name: "YouTube", url: HIND_GURU_SITE_DATA.contact.socials.youtube, icon: Youtube },
  { name: "Twitter", url: HIND_GURU_SITE_DATA.contact.socials.twitter, icon: Twitter },
  { name: "Telegram", url: HIND_GURU_SITE_DATA.contact.socials.telegram, icon: Send },
];

const PHONES = [
  ["+919206961786", "+91 92069 61786"],
  ["+919206962786", "+91 92069 62786"],
  ["+919206963786", "+91 92069 63786"],
  ["+919355898909", "+91 93558 98909"],
];

const CENTRES = ["Okhla (Girls)", "Okhla (Boys)", "Jamia Hamdard", "Shamli School", "Meerut", "Saharanpur", "Kanpur", "Budaun"];

/** Wider than `container-page` so the footer columns use the full screen on large displays. */
const WIDE = "mx-auto w-full max-w-[1536px] px-4 sm:px-6 lg:px-10";

/** Letters of the footer wordmark; `null` marks the space. */
const WORDMARK = "HIND GURU".split("").map((ch) => (ch === " " ? null : ch));

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-5 text-base font-semibold text-white">{children}</h3>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 text-white/70 hover:text-white transition">
      <span className="h-1 w-1 rounded-full bg-white/30 transition-all group-hover:w-3 group-hover:bg-[#FFD447]" />
      {children}
    </Link>
  );
}

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [wordmarkVisible, setWordmarkVisible] = useState(true);

  // Pause the looping wordmark animation while it is off-screen.
  useEffect(() => {
    const el = wordmarkRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setWordmarkVisible(entry.isIntersecting), { rootMargin: "120px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer className="relative mt-10 sm:mt-14">
      {/* ── Admission CTA card (overlaps the dark footer) ── */}
      <div className={`${WIDE} relative z-10`}>
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-8 sm:px-10 sm:py-10 shadow-[0_24px_48px_-28px_rgba(15,23,42,0.35)]">
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Admissions Open 2026–27</span>
              <h2 className="mt-2 text-2xl sm:text-[30px] font-bold leading-tight text-[#01202B]">
                Start your NEET / IIT-JEE journey with <span className="whitespace-nowrap text-[#2E9E44]">Hind Guru</span>
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Class 8th–12th &amp; 12th pass · Separate boys &amp; girls campuses · Up to 100% HGST tuition scholarship.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/register" className="btn-primary">
                Apply Now <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="tel:+919206961786" className="btn-secondary">
                <Phone className="h-4 w-4" /> Call Counsellor
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Dark footer body ── */}
      <div className="relative -mt-24 overflow-hidden bg-[#0B2E17] pt-36 text-white">
        <div className={`${WIDE} relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 xl:grid-cols-[1.35fr_0.8fr_0.95fr_1.3fr_0.85fr] gap-10 lg:gap-8 xl:gap-10 pb-2`}>
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4 xl:col-span-1 space-y-5">
            <Link href="/" className="inline-block rounded-2xl bg-white px-4 py-2.5 shadow-lg" aria-label="The Hind Guru Academy — Home">
              <BrandLogo />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">{HIND_GURU_SITE_DATA.about.vision}</p>

            <div className="flex items-center gap-2.5">
              {SOCIALS.map(({ name, url, icon: Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  title={name}
                  className="h-10 w-10 rounded-full border border-white/15 bg-white/5 text-white flex items-center justify-center hover:bg-[#FFD447] hover:border-[#FFD447] hover:text-[#14532D] hover:-translate-y-0.5 transition"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 max-w-sm">
              <div className="text-xs font-bold text-white mb-2.5">📬 Admission &amp; HGST scholarship alerts</div>
              {subscribed ? (
                <div className="flex items-center gap-2 rounded-xl bg-[#2E9E44]/25 border border-[#2E9E44]/40 px-3.5 py-2.5 text-xs font-bold text-white">
                  <CheckCircle2 className="h-4 w-4 text-[#FFD447]" /> Subscribed! We’ll notify you about new batches.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <label htmlFor="footer-newsletter" className="sr-only">Email address</label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your email address"
                    className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#FFD447] focus:ring-2 focus:ring-[#FFD447]/30"
                  />
                  <button type="submit" className="btn-accent !px-5 !py-2.5 shrink-0">
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2 xl:col-span-1">
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-3 text-sm">
              {QUICK_LINKS.map(([label, href]) => (
                <li key={href}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
              <li>
                <a
                  href={PROSPECTUS_PDF}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#FFD447] hover:underline"
                >
                  <FileDown className="h-4 w-4" /> Prospectus 2026
                </a>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-2 xl:col-span-1">
            <FooterHeading>Programs</FooterHeading>
            <ul className="space-y-3 text-sm">
              {PROGRAM_LINKS.map(([label, href]) => (
                <li key={href}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-4 xl:col-span-1">
            <FooterHeading>Get in Touch</FooterHeading>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <span className="h-9 w-9 shrink-0 rounded-lg bg-white/10 text-[#FFD447] flex items-center justify-center">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-bold text-white">Head Office &amp; Girls Campus</div>
                  <div className="text-white/65 leading-relaxed">{HIND_GURU_SITE_DATA.contact.headOffice.address}</div>
                </div>
              </li>
              <li className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <span className="h-9 w-9 shrink-0 rounded-lg bg-white/10 text-[#FFD447] flex items-center justify-center">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="grid grid-cols-1 min-[400px]:grid-cols-2 xl:grid-cols-1 gap-x-4 gap-y-1">
                  {PHONES.map(([tel, label]) => (
                    <a key={tel} href={`tel:${tel}`} className="font-semibold text-white/85 hover:text-[#FFD447] transition whitespace-nowrap">
                      {label}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <span className="h-9 w-9 shrink-0 rounded-lg bg-white/10 text-[#FFD447] flex items-center justify-center">
                  <Mail className="h-4 w-4" />
                </span>
                <a href={`mailto:${HIND_GURU_SITE_DATA.contact.email}`} className="font-semibold text-white/85 hover:text-[#FFD447] transition break-all">
                  {HIND_GURU_SITE_DATA.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Centres — own column on xl, chip row below on smaller screens */}
          <div className="sm:col-span-2 lg:col-span-12 xl:col-span-1">
            <FooterHeading>Our Centres</FooterHeading>
            <ul className="flex flex-wrap gap-2 text-sm xl:flex-col xl:flex-nowrap xl:gap-3">
              {CENTRES.map((c) => (
                <li key={c}>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/80 hover:text-white hover:border-[#FFD447]/60 transition xl:rounded-none xl:border-0 xl:bg-transparent xl:p-0 xl:text-sm xl:font-normal xl:text-white/70"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FFD447] transition group-hover:-translate-y-0.5" />
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Animated wordmark — a pencil writes "HIND GURU" on a loop (CSS: .hg-ft-*) */}
        <div
          ref={wordmarkRef}
          aria-hidden="true"
          className={`pointer-events-none select-none mx-auto w-full max-w-[1280px] px-4 sm:px-8 pt-2 pb-4 sm:pb-6 ${
            wordmarkVisible ? "" : "hg-ft-paused"
          }`}
        >
          <svg viewBox="0 -20 1400 275" overflow="visible" className="block h-auto w-full">
            <defs>
              <linearGradient id="hg-ft-ink" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#4ADE80" />
                <stop offset="55%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#FFD447" />
              </linearGradient>
            </defs>

            <text
              x="50"
              y="215"
              textLength="1300"
              lengthAdjust="spacingAndGlyphs"
              className="hg-ft-word"
              fill="url(#hg-ft-ink)"
            >
              {(() => {
                let n = 0;
                return WORDMARK.map((ch, i) => {
                  if (ch === null) return <tspan key={i}> </tspan>;
                  const delay = (n++ * 0.32).toFixed(2);
                  return (
                    <tspan key={i} className="hg-ft-letter" style={{ animationDelay: `${delay}s` }}>
                      {ch}
                    </tspan>
                  );
                });
              })()}
            </text>

            {/* drawn right → left, following the pencil on its way back */}
            <path className="hg-ft-underline" d="M1335 240 C 1010 226, 430 256, 70 236" />

            <g className="hg-ft-pencil">
              <g className="hg-ft-pencil-bob">
                <PencilGlyph scale={1.05} />
              </g>
            </g>
          </svg>
        </div>

        {/* Bottom legal bar — extra padding so the floating Guru AI button never covers it */}
        <div className="relative border-t border-white/10 bg-[#082412]">
          <div className={`${WIDE} pt-5 pb-24 md:pb-5 md:pr-48 flex flex-col-reverse md:flex-row items-center justify-between gap-3 text-xs text-white/55 text-center md:text-left`}>
            <p>
              © {new Date().getFullYear()} <span className="font-semibold text-white/85">The Hind Guru Academy</span>. All rights reserved.
              <span className="hidden sm:inline"> · Design by Gravitasss Pvt. Ltd.</span>
            </p>
            <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-semibold">
              <Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition">Terms &amp; Conditions</Link>
              <Link href="/contact" className="hover:text-white transition">Contact</Link>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 hover:bg-white/10 hover:text-white transition"
              >
                <ArrowUp className="h-3.5 w-3.5" /> Top
              </button>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
