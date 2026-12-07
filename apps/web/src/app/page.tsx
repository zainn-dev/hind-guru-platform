"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  HeartHandshake,
  MessageSquareHeart,
  Play,
  ShieldCheck,
  Users,
  Video,
  X,
} from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { formatInr } from "@hind-guru/ui";
import { Mentor2DCharacter } from "../components/characters/HindGuruCharacters";
import { HeroTopperDeck } from "../components/HeroTopperDeck";
import {
  FALLBACK_COURSES,
  FALLBACK_FACULTY,
  FALLBACK_LIVE_CLASSES,
  FALLBACK_SHORTS,
} from "../lib/webClient";

const FAQ_ITEMS = [
  {
    q: "What courses does The Hind Guru Academy offer?",
    a: "We offer Four-Year, Two-Year, One-Year and Crash Courses for NEET-UG (Medical) and IIT-JEE (Mains & Advanced), Foundation programs for Classes 8th, 9th & 10th, The Knowledge Train Program for 11th pass students, CUET-UG & CLAT, and UPSC Civil Services.",
  },
  {
    q: "Where are The Hind Guru Academy campuses located?",
    a: "Head Office: D-6, Thokar No. 3, Kalindi Kunj Road, Abul Fazal Enclave, Jamia Nagar, Okhla, New Delhi - 110025. Branches: Radiance Building D-307 (Okhla), VR Academy E-92 (South Ex Part 1), and The Hind Guru International School in Shamli (U.P.).",
  },
  {
    q: "Are scholarships available for admission?",
    a: "Yes! As published on thehindguru.com, deserving students can receive up to 90% scholarships, with a minimum 15% scholarship on qualifying.",
  },
  {
    q: "What facilities are provided at the academy?",
    a: "Extensive library with 1,000+ books, highly experienced staff with 100+ years collective experience, safe environment for girls, daily lectures, doubt clearing sessions, regular weekly tests, parent feedback, and 24/7 online support.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: "easeOut" },
  }),
};

export default function HomePage() {
  const [introOpen, setIntroOpen] = useState(false);
  const [courseFilter, setCourseFilter] = useState<string>("ALL");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredCourses =
    courseFilter === "ALL"
      ? FALLBACK_COURSES.slice(0, 6)
      : FALLBACK_COURSES.filter((c) => c.category === courseFilter);

  return (
    <div className="pb-6">
      {/* HERO SECTION */}
      <section className="relative pt-4 pb-8 lg:pt-6 lg:pb-10 overflow-x-clip">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs font-bold text-[#1E7330]"
            >
              <span className="h-2 w-2 rounded-full bg-[#FFD447]" />
              WELCOME TO {HIND_GURU_SITE_DATA.brand.name} • OKHLA, NEW DELHI
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#162230] leading-[1.12]">
              Learn.{" "}
              <span className="text-[#1E7330] underline decoration-[#FFD447] decoration-4 underline-offset-4">
                Practice.
              </span>{" "}
              Achieve.
            </h1>

            <p className="text-base sm:text-[17px] text-[#667085] max-w-2xl leading-relaxed">
              {HIND_GURU_SITE_DATA.brand.heroSupportingText}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2E9E44] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(46,158,68,0.34)] hover:bg-[#1E7330] transition"
                >
                  Explore Courses <ArrowRight className="h-4 w-4 text-[#FFD447]" />
                </Link>
              </motion.div>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={() => setIntroOpen(true)}
                className="inline-flex items-center gap-2 rounded-full glass-card px-6 py-3.5 text-sm font-bold text-[#1E7330] hover:bg-white transition"
              >
                <Play className="h-4 w-4 fill-[#1E7330]" /> Watch Intro
              </motion.button>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFD447] px-5 py-3.5 text-sm font-extrabold text-[#1E7330] shadow-md hover:brightness-95 transition"
                >
                  Student Portal
                </Link>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {HIND_GURU_SITE_DATA.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + idx * 0.08 }}
                  whileHover={{ y: -3 }}
                  className="glass-card rounded-2xl p-3.5 text-center"
                >
                  <div className="text-2xl font-extrabold text-[#1E7330]">{stat.value}</div>
                  <div className="text-xs font-semibold text-[#667085]">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Composition: 3-Card Interactive Toppers Stack & Slide Deck */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-6 flex justify-center py-2"
          >
            <HeroTopperDeck />
          </motion.div>
        </div>
      </section>

      {/* PROSPECTUS 2026: FOUNDER'S MESSAGE & VERIFIED RESULTS STRIP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-3xl border border-slate-200 bg-[#F8FAF8] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-3">
            <span className="inline-block rounded-full bg-[#ECF8EE] border border-[#BBF7D0] px-3 py-1 text-[11px] font-extrabold text-[#1E7330]">
              PROSPECTUS 2026 • FOUNDER&apos;S MESSAGE
            </span>
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              {HIND_GURU_SITE_DATA.prospectus2026.founder.name} — {HIND_GURU_SITE_DATA.prospectus2026.founder.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              “{HIND_GURU_SITE_DATA.prospectus2026.founder.message}”
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {HIND_GURU_SITE_DATA.prospectus2026.founder.degrees.map((d) => (
                <span key={d} className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-[#1E7330]">
                  {d}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#1E7330]">
                Verified Toppers (NEET 2026 / 2024 • JEE Adv. 2025 • Jamia)
              </span>
              <Link href="/results" className="text-xs font-extrabold text-[#2E9E44] hover:underline">
                Full Results →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { name: "Fahad", score: "706/720", tag: "VMMC New Delhi" },
                { name: "Mohd. Tahir", score: "AIR 334", tag: "IIT-BHU (CSE)" },
                { name: "Haseen", score: "620", tag: "NEET 2026" },
                { name: "Atiqua", score: "98.3%", tag: "3rd in Jamia X" },
              ].map((t) => (
                <div key={t.name} className="rounded-2xl bg-white border border-slate-200 p-3 text-center shadow-sm">
                  <div className="text-lg font-extrabold text-[#2E9E44]">{t.score}</div>
                  <div className="text-xs font-extrabold text-[#0F172A]">{t.name}</div>
                  <div className="text-[10px] font-semibold text-slate-500">{t.tag}</div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 px-4 py-3 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
              <span>
                <strong className="text-[#1E7330]">Separate Boys &amp; Girls Campuses</strong> + CBSE Schooling + Shams Hostel
              </span>
              <Link href="/about" className="font-extrabold text-[#2E9E44] hover:underline">
                Campuses &amp; Hostel →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VISION, MISSION & CORE VALUE FROM THEHINDGURU.COM */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { tag: "OUR VISION", gold: false, title: "Inspire & Shape Youth", text: HIND_GURU_SITE_DATA.about.vision },
            { tag: "OUR MISSION", gold: false, title: "Inclusive Learning Haven", text: HIND_GURU_SITE_DATA.about.mission },
            { tag: "OUR CORE VALUE", gold: true, title: "Academic Integrity & Excellence", text: HIND_GURU_SITE_DATA.about.coreValueHeadline },
          ].map((card, i) => (
            <motion.div
              key={card.tag}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i * 0.08}
              className="glass-card glass-card-hover shimmer-card rounded-3xl p-6 space-y-2"
            >
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
                  card.gold ? "bg-[#FFD447] text-[#1E7330]" : "bg-[#2E9E44]/10 text-[#1E7330]"
                }`}
              >
                {card.tag}
              </span>
              <h2 className="text-lg font-extrabold text-[#162230]">{card.title}</h2>
              <p className="text-sm text-[#667085] leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* QUICK-ACCESS LEARNING MODULES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              title: "Insta Video Reels",
              desc: "Swipe through vertical concept reels & campus highlights.",
              href: "/video-gallery",
              icon: Play,
              badge: "Video Gallery",
            },
            {
              title: "Photo Gallery",
              desc: "Explore Okhla & Shamli campus photos, events & achievers.",
              href: "/gallery",
              icon: GraduationCap,
              badge: "Campus Photos",
            },
            {
              title: "Guru Connect",
              desc: "Secure student-to-faculty doubt messaging without sharing phone numbers.",
              href: "/guru-connect",
              icon: MessageSquareHeart,
              badge: "Faculty Chat",
            },
            {
              title: "Guru Quick Meet",
              desc: "Book 1-on-1 live doubt sessions with conflict-free time slots.",
              href: "/guru-quick-meet",
              icon: Video,
              badge: "1-on-1 Meet",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i * 0.07}
            >
              <Link href={item.href} className="block h-full glass-card glass-card-hover shimmer-card rounded-2xl sm:rounded-3xl p-3.5 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5 sm:mb-3">
                  <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-xl sm:rounded-2xl bg-[#2E9E44] text-[#FFD447] flex items-center justify-center shadow-md shrink-0">
                    <item.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <span className="rounded-full bg-[#2E9E44]/10 px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-bold text-[#1E7330]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-[#162230] leading-snug">{item.title}</h3>
                <p className="mt-1 text-[11px] sm:text-xs text-[#667085] leading-relaxed line-clamp-3">{item.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CAREER-SHAPING PROGRAMS (COURSES) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E7330]">
              AVAILABLE FOR BOTH IIT-JEE & NEET • THE KNOWLEDGE TRAIN PROGRAM
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162230] mt-1">
              Our Career-Shaping Programs
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              ["ALL", "All"],
              ["NEET", "NEET"],
              ["IIT_JEE", "IIT-JEE"],
              ["FOUNDATION", "Foundation"],
              ["CUET_CLAT", "CUET & CLAT"],
              ["UPSC", "UPSC"],
            ].map(([val, label]) => (
              <motion.button
                whileTap={{ scale: 0.94 }}
                key={val}
                type="button"
                onClick={() => setCourseFilter(val!)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  courseFilter === val
                    ? "bg-[#2E9E44] text-white shadow-md"
                    : "glass-card text-[#1E7330] hover:bg-white"
                }`}
              >
                {label}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.32, delay: i * 0.04 }}
              className="card-3d shimmer-card rounded-[28px] p-6 flex flex-col justify-between gap-5"
            >
              {/* Top Header: Crisp 1:1 Uncropped Course Visual + Title & Badges */}
              <div className="flex items-start gap-4">
                <div className="h-20 w-20 rounded-2xl overflow-hidden shrink-0 shadow-[0_12px_24px_-6px_rgba(46,158,68,0.4)] border-2 border-white bg-[#2E9E44]">
                  <img
                    src={course.thumbnailUrl}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-[#FFD447] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1E7330] shadow-sm">
                      {course.category.replace("_", " ")}
                    </span>
                    <span className="rounded-full bg-[#2E9E44]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#1E7330]">
                      {course.batchLabel}
                    </span>
                  </div>
                  <h3 className="text-[15px] sm:text-base font-extrabold text-[#162230] leading-snug">
                    {course.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-[#667085] line-clamp-2 leading-relaxed">{course.subtitle}</p>

                <div className="text-[11px] font-semibold text-[#1E7330] bg-[#2E9E44]/[0.06] rounded-xl px-3 py-1.5 inline-block">
                  Eligibility: {course.classEligibility}
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-[11px] rounded-2xl bg-white/80 border border-[#2E9E44]/12 py-2.5 px-2 shadow-inner">
                  <div>
                    <div className="font-extrabold text-[#1E7330]">{course.durationLabel}</div>
                    <div className="text-[10px] text-[#667085]">Duration</div>
                  </div>
                  <div>
                    <div className="font-extrabold text-[#1E7330]">{course.lectureCount}+</div>
                    <div className="text-[10px] text-[#667085]">Lectures</div>
                  </div>
                  <div>
                    <div className="font-extrabold text-[#1E7330]">{course.testCount}</div>
                    <div className="text-[10px] text-[#667085]">Tests</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#2E9E44]/12">
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-[#2E9E44]">Up to 100% Scholarship (HGST)</div>
                  <div className="text-[11px] text-[#667085] truncate">{course.scholarshipNote}</div>
                </div>
                <Link
                  href={`/courses/${course.slug}`}
                  className="shrink-0 rounded-full bg-[#2E9E44] px-4 py-2.5 text-xs font-bold text-white shadow-[0_10px_22px_rgba(46,158,68,0.34)] hover:bg-[#1E7330] transition"
                >
                  Course Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* LIVE CLASSES */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6"
      >
        <div className="glass-indigo rounded-3xl p-6 sm:p-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <Mentor2DCharacter />
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD447] px-3 py-1 text-[11px] font-extrabold text-[#1E7330]">
                  LIVE & UPCOMING SCHEDULE
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-1.5">Interactive Live Classes</h2>
                <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                  Daily lectures, live doubt clearance & automatic recorded playback.
                </p>
              </div>
            </div>
            <Link
              href="/live-classes"
              className="shrink-0 rounded-full bg-white text-[#1E7330] px-5 py-2.5 text-xs font-extrabold hover:bg-[#FFD447] transition"
            >
              Full Live Schedule
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FALLBACK_LIVE_CLASSES.map((cls) => (
              <motion.div
                whileHover={{ y: -4 }}
                key={cls.id}
                className="rounded-2xl bg-white/10 border border-white/20 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold ${
                        cls.status === "LIVE"
                          ? "bg-rose-500 text-white"
                          : "bg-[#FFD447]/20 text-[#FFD447]"
                      }`}
                    >
                      {cls.status === "LIVE" ? "● LIVE NOW" : "UPCOMING"}
                    </span>
                    <span className="text-white/75">{cls.subject}</span>
                  </div>
                  <h3 className="font-bold text-sm leading-snug">{cls.title}</h3>
                  <p className="text-xs text-white/75 mt-1">Topic: {cls.topic}</p>
                </div>
                <div className="flex items-center justify-between text-xs pt-2.5 border-t border-white/15">
                  <div>
                    <div className="font-bold">{cls.facultyName}</div>
                    <div className="text-white/70 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {cls.startsAt}
                    </div>
                  </div>
                  <Link
                    href="/live-classes"
                    className="rounded-xl bg-[#FFD447] px-3.5 py-1.5 font-extrabold text-[#1E7330]"
                  >
                    Join
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* OUR GURUS & VIDEO REELS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">Our Academic Faculty &amp; Video Reels</h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
              Subject specialists across Chemistry, Physics, Biology, Zoology, Mathematics, Science, English &amp; SST.
            </p>
          </div>
          <Link href="/faculty" className="text-xs font-extrabold text-[#1E7330] hover:underline">
            View All {HIND_GURU_SITE_DATA.faculty.length} Faculty →
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {FALLBACK_FACULTY.slice(0, 4).map((f, i) => (
            <motion.div
              key={f.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i * 0.06}
            >
              <Link
                href={`/faculty/${f.id}`}
                className="glass-card glass-card-hover shimmer-card rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-center text-center sm:text-left gap-2.5 sm:gap-3.5 h-full"
              >
                <img
                  src={f.imageUrl}
                  alt={f.name}
                  className="h-16 w-16 rounded-full object-cover border-2 border-[#2E9E44] bg-[#F8FAF8] shrink-0"
                />
                <div className="min-w-0 w-full">
                  <div className="text-[10px] sm:text-[11px] font-extrabold text-[#1E7330]">{f.subject}</div>
                  <div className="font-extrabold text-xs sm:text-sm text-[#162230] truncate">{f.name}</div>
                  <div className="text-[10px] sm:text-[11px] text-[#667085]">{f.experienceYears}+ Years Exp</div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-5">
          {FALLBACK_SHORTS.map((s, i) => (
            <motion.div
              key={s.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i * 0.07}
              whileHover={{ y: -5 }}
            >
              <Link
                href="/video-gallery"
                className="block group relative rounded-2xl sm:rounded-3xl overflow-hidden h-52 sm:h-64 bg-[#2E9E44] shadow-lg"
              >
                <img
                  src={s.thumbnailUrl}
                  alt={s.title}
                  className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E7330] via-[#1E7330]/30 to-transparent" />
                <div className="absolute top-3 left-3 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold text-white">
                  {s.subject} • Reels
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-11 w-11 rounded-full bg-[#FFD447] text-[#1E7330] flex items-center justify-center shadow-xl group-hover:scale-110 transition">
                    <Play className="h-5 w-5 fill-[#1E7330]" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <div className="font-extrabold text-sm leading-snug">{s.title}</div>
                  <div className="text-xs text-white/80 mt-0.5">{s.facultyName}</div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY HIND GURU + FACILITIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: BookOpen, ...HIND_GURU_SITE_DATA.highlights[0]! },
            { icon: Award, ...HIND_GURU_SITE_DATA.highlights[1]! },
            { icon: ShieldCheck, ...HIND_GURU_SITE_DATA.highlights[2]! },
            { icon: HeartHandshake, ...HIND_GURU_SITE_DATA.highlights[3]! },
          ].map((h, i) => (
            <motion.div
              key={h.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i * 0.06}
              className="glass-card glass-card-hover shimmer-card rounded-3xl p-5 space-y-2"
            >
              <div className="h-10 w-10 rounded-2xl bg-[#2E9E44] text-[#FFD447] flex items-center justify-center">
                <h.icon className="h-5 w-5" />
              </div>
              <h3 className="font-extrabold text-sm text-[#162230]">{h.title}</h3>
              <p className="text-xs text-[#667085] leading-relaxed">{h.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="glass-card rounded-3xl p-4 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {HIND_GURU_SITE_DATA.facilities.map((fac) => (
            <div key={fac} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
              <CheckCircle2 className="h-4 w-4 text-[#2E9E44] shrink-0" />
              <span>{fac}</span>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS FROM THEHINDGURU.COM */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162230]">What People Say</h2>
          <Link href="/results" className="text-xs font-extrabold text-[#1E7330] hover:underline">
            All Testimonials & Results →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {HIND_GURU_SITE_DATA.testimonials.slice(0, 6).map((t, i) => (
            <motion.div
              key={t.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              custom={i * 0.05}
              className="glass-card glass-card-hover rounded-3xl p-5 flex flex-col justify-between gap-3"
            >
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">“{t.quote}”</p>
              <div className="flex items-center gap-2.5 pt-2.5 border-t border-[#2E9E44]/10">
                <div className="h-8 w-8 rounded-full bg-[#2E9E44] text-[#FFD447] flex items-center justify-center font-extrabold text-xs">
                  {t.studentName[0]}
                </div>
                <div className="font-extrabold text-xs text-[#162230]">{t.studentName}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ANIMATED FAQ ACCORDION */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#162230] text-center mb-4">
            Frequently Asked Questions
          </h2>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="glass-card rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#162230] hover:bg-white/40 transition"
                >
                  <span>{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0 text-[#1E7330]"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 text-xs sm:text-sm text-[#667085] leading-relaxed border-t border-[#2E9E44]/10 pt-2.5">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4"
      >
        <div className="glass-indigo rounded-3xl p-7 sm:p-10 text-center text-white space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Start Your Preparation with Hind Guru Today!
          </h2>
          <p className="text-xs sm:text-sm text-white/85 max-w-2xl mx-auto">
            Join our New Delhi or Shamli campuses or begin online with NEET, IIT-JEE, Foundation, CUET & CLAT courses — up to 90% scholarships available.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/register"
              className="rounded-full bg-[#FFD447] px-6 py-3 text-sm font-extrabold text-[#1E7330] shadow-lg hover:brightness-95"
            >
              Apply Now — Student Registration
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
            >
              Visit Okhla / South Ex Campus
            </Link>
          </div>
        </div>
      </motion.section>

      <AnimatePresence>
        {introOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="glass-card rounded-3xl max-w-xl w-full p-6 space-y-4 bg-white"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-lg text-[#1E7330]">The Hind Guru Academy — Intro</h3>
                <button type="button" onClick={() => setIntroOpen(false)} className="p-1.5 rounded-xl hover:bg-slate-100">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="rounded-2xl bg-[#2E9E44] text-white p-6 text-center space-y-3">
                <Users className="h-10 w-10 text-[#FFD447] mx-auto" />
                <div className="font-bold">Official YouTube Introduction</div>
                <a
                  href={HIND_GURU_SITE_DATA.brand.youtubeIntroUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FFD447] px-5 py-2.5 text-xs font-extrabold text-[#1E7330]"
                >
                  <Play className="h-4 w-4" /> Open on YouTube
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
