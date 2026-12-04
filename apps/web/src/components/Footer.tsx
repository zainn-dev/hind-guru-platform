import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="bg-[#363C7A] text-white mt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <BrandLogo white className="h-11 w-auto" />
          <p className="text-sm text-white/80 leading-relaxed">
            {HIND_GURU_SITE_DATA.about.vision}
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <a
              href={HIND_GURU_SITE_DATA.contact.socials.youtube}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-[#FFD447] hover:text-[#363C7A] transition"
            >
              YouTube
            </a>
            <a
              href={HIND_GURU_SITE_DATA.contact.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-[#FFD447] hover:text-[#363C7A] transition"
            >
              Instagram
            </a>
            <a
              href={HIND_GURU_SITE_DATA.contact.socials.telegram}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-[#FFD447] hover:text-[#363C7A] transition"
            >
              Telegram
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#FFD447] mb-4">Courses</h3>
          <ul className="space-y-2.5 text-sm text-white/85">
            <li><Link href="/courses?category=NEET" className="hover:text-[#FFD447]">NEET-UG Coaching</Link></li>
            <li><Link href="/courses?category=IIT_JEE" className="hover:text-[#FFD447]">IIT-JEE (Mains & Advanced)</Link></li>
            <li><Link href="/courses?category=FOUNDATION" className="hover:text-[#FFD447]">Foundation (8th, 9th & 10th)</Link></li>
            <li><Link href="/courses?category=CUET_CLAT" className="hover:text-[#FFD447]">CUET & CLAT</Link></li>
            <li><Link href="/courses?category=UPSC" className="hover:text-[#FFD447]">UPSC Civil Services</Link></li>
            <li><Link href="/test-series" className="hover:text-[#FFD447]">IIT & NEET Test Series</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#FFD447] mb-4">Ecosystem & Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-white/85">
            <li><Link href="/guru-ai" className="hover:text-[#FFD447]">Guru AI 24/7 Tutor</Link></li>
            <li><Link href="/guru-shorts" className="hover:text-[#FFD447]">Guru Shorts</Link></li>
            <li><Link href="/video-gallery" className="hover:text-[#FFD447]">Video Reels Gallery</Link></li>
            <li><Link href="/gallery" className="hover:text-[#FFD447]">Photo Gallery</Link></li>
            <li><Link href="/guru-connect" className="hover:text-[#FFD447]">Guru Connect</Link></li>
            <li><Link href="/guru-quick-meet" className="hover:text-[#FFD447]">Guru Quick Meet</Link></li>
            <li><Link href="/faculty" className="hover:text-[#FFD447]">Our Gurus (Faculty)</Link></li>
            <li><Link href="/about" className="hover:text-[#FFD447]">About & Philosophy</Link></li>
            <li><Link href="/faq" className="hover:text-[#FFD447]">FAQs</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm text-white/85">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#FFD447] mb-4">Head Office & Contact</h3>
          <div className="flex items-start gap-2.5">
            <MapPin className="h-4 w-4 text-[#FFD447] shrink-0 mt-1" />
            <span>{HIND_GURU_SITE_DATA.contact.headOffice.address}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Phone className="h-4 w-4 text-[#FFD447] shrink-0 mt-1" />
            <span>
              (+91) 9206 961 786 / 962 786 / 963 786
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 text-[#FFD447] shrink-0" />
            <a href="mailto:info@thehindguru.com" className="hover:text-[#FFD447]">
              info@thehindguru.com
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15 py-5 px-4 text-xs text-white/75">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} THE HIND GURU ACADEMY • New Delhi & Shamli. Powered by Hind Guru EdTech Platform.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#FFD447]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#FFD447]">Terms & Conditions</Link>
            <Link href="/contact" className="hover:text-[#FFD447]">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
