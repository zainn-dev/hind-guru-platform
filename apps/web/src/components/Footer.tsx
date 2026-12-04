import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="mt-8 px-3 sm:px-6 pb-6">
      <div className="glass-indigo mx-auto max-w-[1440px] rounded-[32px] text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand & Vision */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo white className="h-11 w-auto" />
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              {HIND_GURU_SITE_DATA.about.vision}
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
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
                  className="rounded-full bg-white/10 border border-white/15 px-3 py-1.5 font-semibold hover:bg-[#FFD447] hover:text-[#363C7A] transition"
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FFD447] mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-white/85">
              <li><Link href="/" className="hover:text-[#FFD447] transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#FFD447] transition">About Us</Link></li>
              <li><Link href="/philosophy" className="hover:text-[#FFD447] transition">Philosophy</Link></li>
              <li><Link href="/faculty" className="hover:text-[#FFD447] transition">Faculty</Link></li>
              <li><Link href="/gallery" className="hover:text-[#FFD447] transition">Photo Gallery</Link></li>
              <li><Link href="/video-gallery" className="hover:text-[#FFD447] transition">Video Gallery (Reels)</Link></li>
              <li><Link href="/results" className="hover:text-[#FFD447] transition">Results & Achievers</Link></li>
              <li><Link href="/contact" className="hover:text-[#FFD447] transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FFD447] mb-3.5">
              Courses
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-white/85">
              <li><Link href="/courses?category=NEET" className="hover:text-[#FFD447] transition">NEET-UG Medical</Link></li>
              <li><Link href="/courses?category=IIT_JEE" className="hover:text-[#FFD447] transition">IIT-JEE (Mains & Adv)</Link></li>
              <li><Link href="/courses?category=FOUNDATION" className="hover:text-[#FFD447] transition">Foundation (8th–10th)</Link></li>
              <li><Link href="/courses?category=CUET_CLAT" className="hover:text-[#FFD447] transition">CUET & CLAT</Link></li>
              <li><Link href="/courses?category=UPSC" className="hover:text-[#FFD447] transition">UPSC Civil Services</Link></li>
              <li><Link href="/test-series" className="hover:text-[#FFD447] transition">IIT & NEET Test Series</Link></li>
              <li><Link href="/study-materials" className="hover:text-[#FFD447] transition">Old Papers & Notes</Link></li>
            </ul>
          </div>

          {/* Head Office, Branch Offices & Verified Phone Numbers */}
          <div className="lg:col-span-4 space-y-3.5 text-xs sm:text-sm text-white/85">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#FFD447]">
              Head Office & Contact
            </h3>

            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#FFD447] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-white text-xs">Head Office (Okhla, New Delhi)</div>
                <div className="text-xs text-white/80 leading-relaxed">
                  {HIND_GURU_SITE_DATA.contact.headOffice.address}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 text-[#FFD447] shrink-0 mt-0.5" />
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold">
                <a href="tel:+919206961786" className="hover:text-[#FFD447] transition">
                  (+91) 9206 961 786
                </a>
                <a href="tel:+919206962786" className="hover:text-[#FFD447] transition">
                  (+91) 9206 962 786
                </a>
                <a href="tel:+919206963786" className="hover:text-[#FFD447] transition">
                  (+91) 9206 963 786
                </a>
                <a href="tel:+917982602480" className="hover:text-[#FFD447] transition">
                  (+91) 7982 602 480
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#FFD447] shrink-0" />
              <a href="mailto:info@thehindguru.com" className="text-xs font-semibold hover:text-[#FFD447] transition">
                info@thehindguru.com
              </a>
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/15 p-3 space-y-1.5 text-[11px] text-white/80">
              <div className="font-bold text-[#FFD447] uppercase tracking-wider text-[10px]">
                Branch Offices
              </div>
              <div>• Radiance Building, D-307, Abul Fazal Enclave, Jamia Nagar, Okhla, New Delhi</div>
              <div>• VR Academy, E-92, South Ex Part 1, New Delhi - 110049</div>
              <div>
                • The Hind Guru International School, Garhi Pukhta, Shamli (U.P.) •{" "}
                <a href="tel:+919411030726" className="text-white font-semibold hover:text-[#FFD447]">
                  (+91) 9411 030 726
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar with right padding so floating Guru AI widget never overlaps links */}
        <div className="border-t border-white/15 bg-black/15 py-4 px-5 sm:px-8 pr-6 lg:pr-56 text-xs text-white/75">
          <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>© {new Date().getFullYear()} THE HIND GURU ACADEMY. All Rights Reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/privacy-policy" className="hover:text-[#FFD447] transition">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-[#FFD447] transition">Terms & Conditions</Link>
              <Link href="/faq" className="hover:text-[#FFD447] transition">FAQs</Link>
              <Link href="/contact" className="hover:text-[#FFD447] transition">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
