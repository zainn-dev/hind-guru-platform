"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpenCheck,
  ChevronDown,
  ClipboardCheck,
  Clock,
  FileDown,
  FileQuestion,
  GraduationCap,
  Hourglass,
  Library,
  Phone,
  Sparkles,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { PopularCourses } from "./PopularCourses";
import { CourseFinder } from "./CourseFinder";
import { HomeHero } from "./HomeHero";
import { DailyQuiz } from "./DailyQuiz";
import { ResultsSpotlight } from "./ResultsSpotlight";
import type { ClientResultEntry } from "../../lib/results";
import { CounsellingForm } from "../CounsellingForm";
import { Mark } from "../Mark";
import { BranchNetwork } from "../branches/BranchNetwork";
import { TeacherCard } from "../TeacherCard";
import { FALLBACK_LIVE_CLASSES } from "../../lib/webClient";
import { useSiteContent } from "../SiteContentProvider";
import { telHref } from "../../lib/siteContent";

/** Replaced with the admin-set prospectus link at render time. */
const PROSPECTUS_HREF = "#prospectus";


/** Accent per stat card in "Results. At every level" (NEET, JEE, boards, scholarship). */
const IMPACT_ACCENTS: Array<{ icon: LucideIcon; bar: string; soft: string; ink: string }> = [
  { icon: Trophy, bar: "linear-gradient(90deg,#2E9E44,#7BD389)", soft: "#E6F6EA", ink: "#1E7330" },
  { icon: GraduationCap, bar: "linear-gradient(90deg,#FFD447,#F2A900)", soft: "#FFF6D6", ink: "#A16B00" },
  { icon: BookOpenCheck, bar: "linear-gradient(90deg,#2F6FE4,#7FA8F5)", soft: "#E3ECFF", ink: "#2F5FC4" },
  { icon: Sparkles, bar: "linear-gradient(90deg,#8B5CF6,#C4A7FF)", soft: "#EFE8FF", ink: "#6D3FE0" },
];

/** The three big "Explore courses" cards (Vedantu: Competitive Exams / School Tuition / Kids). */
const EXPLORE: Array<{
  range: string;
  rangeColor: string;
  title: string;
  chips: Array<[string, string]>;
  href: string;
  icon: LucideIcon;
  tint: string;
}> = [
  {
    range: "Class 11 – 12th Pass",
    rangeColor: "#2F6FE4",
    title: "Competitive Exams",
    chips: [
      ["NEET-UG", "/courses?category=NEET"],
      ["IIT-JEE", "/courses?category=IIT_JEE"],
      ["Knowledge Train", "/courses/the-knowledge-train-program"],
      ["CUET & CLAT", "/courses?category=CUET_CLAT"],
      ["UPSC", "/courses?category=UPSC"],
    ],
    href: "/courses",
    icon: Trophy,
    tint: "#DDE7FF",
  },
  {
    range: "Class 8 – 10",
    rangeColor: "#7B4FE0",
    title: "Foundation & Boards",
    chips: [
      ["Class 8 – 10 Foundation", "/courses?category=FOUNDATION"],
      ["Olympiad & NTSE", "/courses/foundation-9th-10th-olympiad"],
      ["AMU / JMI Entrance", "/courses/foundation-9th-10th-olympiad"],
      ["School Integrated", "/about"],
    ],
    href: "/courses?category=FOUNDATION",
    icon: GraduationCap,
    tint: "#ECE5FF",
  },
  {
    range: "All classes",
    rangeColor: "#D97706",
    title: "Tests & Scholarship",
    chips: [
      ["Test Series", "/test-series"],
      ["Daily Practice Quiz", "/#daily-quiz"],
      ["Old Papers & Notes", "/study-materials"],
      ["HGST Scholarship", "/scholarship"],
    ],
    href: "/test-series",
    icon: BookOpenCheck,
    tint: "#FFF0D4",
  },
];

const MATERIALS: Array<{ top: string; rest: string; href: string; icon: LucideIcon; bg: string; ring: string; fg: string }> = [
  { top: "Class 11", rest: "chapter notes", href: "/study-materials#notes", icon: BookOpenCheck, bg: "#FFF1CC", ring: "#F6C744", fg: "#8A6200" },
  { top: "Old test", rest: "papers & keys", href: "/study-materials#papers", icon: FileQuestion, bg: "#EDE4FF", ring: "#9C7BEF", fg: "#5B3FD6" },
  { top: "Test", rest: "series & mocks", href: "/test-series", icon: ClipboardCheck, bg: "#DCE9FF", ring: "#7AA6F5", fg: "#2F6FE4" },
  { top: "Daily", rest: "practice quiz", href: "/#daily-quiz", icon: Sparkles, bg: "#CFF8E8", ring: "#4CCB97", fg: "#08805A" },
  { top: "Prospectus", rest: "2026 (PDF)", href: PROSPECTUS_HREF, icon: FileDown, bg: "#FCE3EE", ring: "#EE84B2", fg: "#C02E6E" },
];

function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`text-[26px] sm:text-[30px] lg:text-[36px] font-semibold leading-[1.3] text-[#01202B] ${className}`}>{children}</h2>
  );
}

export type HomeSlots = {
  /** HGST countdown band (server-rendered, may be null). */
  hgst: React.ReactNode;
  reviews: React.ReactNode;
  blog: React.ReactNode;
  resultsExtra: ClientResultEntry[];
};

/** Home page body. Server-loaded sections arrive as slots from app/page.tsx. */
export function HomeContent({ hgst, reviews, blog, resultsExtra }: HomeSlots) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { faculty, faqs, info } = useSiteContent();
  const PHONE = info.phones[0] ?? "";

  return (
    <div>
      {/* ================= HERO: headline + swipeable topper deck ================= */}
      <HomeHero />

      {/* ================= Popular courses quick links ================= */}
      <PopularCourses />

      {/* ================= HGST countdown ================= */}
      {hgst}

      {/* ================= EXPLORE COURSES ================= */}
      <section className="section">
        <div className="container-page">
          <H2>
            Explore courses <span className="text-base font-normal text-slate-500 sm:text-lg">(Class 8 – 12th Pass)</span>
          </H2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {EXPLORE.map((c) => (
              <div
                key={c.title}
                className="relative flex min-h-[400px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_10px_rgba(1,32,43,0.05)]"
              >
                {/* tinted shape + category icon */}
                <div
                  aria-hidden="true"
                  className="absolute -right-10 bottom-0 h-[78%] w-[62%] rounded-tl-[120px]"
                  style={{ backgroundColor: c.tint }}
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-8 right-6 grid h-28 w-28 place-items-center rounded-[32px] bg-white/70 shadow-[0_12px_30px_-14px_rgba(1,32,43,0.35)] ring-1 ring-white sm:h-32 sm:w-32"
                  style={{ color: c.rangeColor }}
                >
                  <c.icon className="h-12 w-12 sm:h-14 sm:w-14" strokeWidth={1.6} />
                </span>

                <div className="relative">
                  <div className="text-[15px] font-medium" style={{ color: c.rangeColor }}>
                    {c.range}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-[#01202B]">{c.title}</h3>
                  <div className="mt-5 flex max-w-[60%] flex-col items-start gap-2.5">
                    {c.chips.map(([label, href]) => (
                      <Link
                        key={label}
                        href={href}
                        className="rounded-md border border-[#BFE5C8] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#1E7330] transition hover:border-[#2E9E44] hover:bg-[#ECF8EE]"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link href={c.href} className="btn-primary relative mt-auto self-start">
                  Explore Courses
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COURSE FINDER ================= */}
      <section className="pb-14 sm:pb-[4.5rem]">
        <div className="container-page">
          <H2 className="mb-8">
            Explore all our <Mark>offerings</Mark>
          </H2>
          <CourseFinder />
        </div>
      </section>

      {/* ================= FREE COUNSELLING BAND ================= */}
      <section className="overflow-hidden bg-[#F8F8F8]">
        <div className="container-page grid grid-cols-1 items-center gap-8 py-12 md:grid-cols-2 md:py-0">
          <div className="md:py-16">
            <H2>
              Book your <Mark>Free Counselling</Mark> session
            </H2>
            <p className="mt-4 text-[15px] text-slate-700">
              Get a free academic counselling session with our Okhla admissions team.
            </p>
            <a href="#counselling" className="btn-primary mt-7 w-full max-w-sm">
              Book a free session
            </a>
          </div>
          <div className="relative hidden h-[340px] md:block">
            <div className="absolute -bottom-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#2E9E44]" />
            <img
              src="https://thehindguru.com/images/achievement-cover.jpg"
              alt="Hind Guru medical achievers"
              className="absolute bottom-0 left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full border-[6px] border-white object-cover shadow-lg"
              loading="lazy"
            />
            <span className="absolute left-[12%] top-10 text-3xl text-[#FFD447]">✦</span>
            <span className="absolute right-[14%] top-24 text-xl text-[#2E9E44]">✦</span>
          </div>
        </div>
      </section>

      {/* ================= HGST SCHOLARSHIP ================= */}
      <section className="section">
        <div className="container-page">
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-[#FFF6D6] lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FFD447] px-3 py-1 text-[13px] font-semibold text-[#01202B]">
                <Trophy className="h-3.5 w-3.5" /> HGST 2027
              </span>
              <H2 className="mt-4">
                Earn up to <Mark>100% scholarship</Mark>
              </H2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-700">
                One test decides your scholarship for NEET, IIT-JEE and Foundation batches. Register once, sit the Hind Guru
                Scholarship Test, and join with your fee waiver already confirmed.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/scholarship" className="btn-primary">
                  Register for HGST
                </Link>
                <Link href="/scholarship#eligibility" className="btn-secondary">
                  Check eligibility
                </Link>
              </div>
            </div>
            <ul className="grid content-center gap-3.5 bg-white/55 p-6 sm:p-10 lg:col-span-5">
              {HIND_GURU_SITE_DATA.prospectus2026.hgstScholarship.criteria.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[15px] text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E9E44]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= STUDY MATERIALS ================= */}
      <section className="pb-14 sm:pb-[4.5rem]">
        <div className="container-page">
          <h2 className="text-[22px] sm:text-2xl font-semibold text-[#01202B]">Study Materials</h2>
          <div className="mt-6 flex gap-4 overflow-x-auto no-scrollbar pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible">
            {MATERIALS.map((m) => (
              <Link
                key={m.top}
                href={m.href === PROSPECTUS_HREF ? info.prospectusUrl : m.href}
                {...(m.href.endsWith(".pdf") ? { download: "The-Hind-Guru-Academy-Prospectus-2026.pdf" } : {})}
                className="group relative flex h-[240px] w-[200px] shrink-0 flex-col overflow-hidden rounded-xl p-4 transition hover:-translate-y-1 lg:w-auto"
                style={{ backgroundColor: m.bg }}
              >
                <div className="text-lg leading-snug text-[#01202B]">
                  <span className="block font-semibold">{m.top}</span>
                  {m.rest}
                </div>
                <div
                  className="absolute -bottom-8 left-1/2 flex h-36 w-36 -translate-x-1/2 items-center justify-center rounded-full border-[6px] bg-white transition group-hover:scale-105"
                  style={{ borderColor: m.ring }}
                >
                  <m.icon className="h-12 w-12 -translate-y-3" style={{ color: m.fg }} strokeWidth={1.5} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= RESULTS ================= */}
      <ResultsSpotlight extra={resultsExtra} />

      {/* ================= TEACHERS ================= */}
      <section className="section">
        <div className="container-page">
          <H2>
            All teachers teach.
            <br />
            Greatest <Mark>teachers</Mark> inspire
          </H2>

          <div className="mt-8 grid grid-cols-1 gap-5 rounded-xl bg-[#F8F8F8] p-5 sm:grid-cols-3 sm:p-6">
            {[
              { icon: GraduationCap, text: "M.Sc., Ph.D. and B.Ed. faculty from Jamia, DU and leading universities" },
              { icon: Library, text: "Daily lectures, doubt sessions and weekly tests with parent feedback" },
              { icon: Hourglass, text: `${HIND_GURU_SITE_DATA.faculty.length} subject specialists with up to 21 years of teaching experience` },
            ].map((f) => (
              <div key={f.text} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#2E9E44]">
                  <f.icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <p className="text-sm leading-relaxed text-slate-700">{f.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {faculty.slice(0, 4).map((f) => (
              <TeacherCard key={f.id} f={f} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/faculty" className="btn-secondary">
              Meet all {HIND_GURU_SITE_DATA.faculty.length} teachers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= DAILY PRACTICE QUIZ ================= */}
      <section id="daily-quiz" className="section scroll-mt-24 bg-[#F8F8F8]">
        <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <H2>
              Five questions. Five minutes. <Mark>Every day.</Mark>
            </H2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
              A quick daily practice set by our faculty — the same habit our toppers built before every mock. Pick your track,
              answer, and see the explanation instantly.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/test-series" className="btn-primary">
                Full test series
              </Link>
              <Link href="/study-materials" className="btn-secondary">
                Old papers &amp; notes
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <DailyQuiz />
          </div>
        </div>
      </section>

      {/* ================= LIVE CLASSES ================= */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <H2>
              Learn <Mark>LIVE</Mark> with our teachers
            </H2>
            <Link href="/live-classes" className="btn-secondary self-start md:self-auto">
              Full schedule
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {FALLBACK_LIVE_CLASSES.map((cls) => (
              <div key={cls.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-[0_2px_10px_rgba(1,32,43,0.04)]">
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`rounded px-2 py-0.5 font-semibold ${
                      cls.status === "LIVE" ? "bg-[#FF4A4A] text-white" : "bg-[#FFF4CC] text-[#6B4E00]"
                    }`}
                  >
                    {cls.status === "LIVE" ? "● LIVE" : "Upcoming"}
                  </span>
                  <span className="text-slate-500">{cls.subject}</span>
                </div>
                <h3 className="mt-3 text-[15px] font-semibold leading-snug text-[#01202B]">{cls.title}</h3>
                <p className="mt-1 text-[13px] text-slate-500">{cls.topic}</p>
                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 mt-5 text-[13px]">
                  <div>
                    <div className="font-medium text-[#01202B]">{cls.facultyName}</div>
                    <div className="mt-0.5 flex items-center gap-1 text-slate-500">
                      <Clock className="h-3 w-3" /> {cls.startsAt}
                    </div>
                  </div>
                  <Link href="/live-classes" className="rounded-md bg-[#01202B] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#1B3540]">
                    Join
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      {reviews}

      {/* ================= IMPACT ================= */}
      <section className="section">
        <div className="container-page">
          <H2>
            Results. At <Mark>every level</Mark>
          </H2>
          <p className="mt-3 text-[15px] text-slate-700">From Class 10 boards to NEET and JEE Advanced.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {HIND_GURU_SITE_DATA.stats.map((s, i) => {
              const a = IMPACT_ACCENTS[i % IMPACT_ACCENTS.length]!;
              const Icon = a.icon;
              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_2px_10px_rgba(1,32,43,0.05)] transition hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(20,83,45,0.35)] sm:p-6"
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: a.bar }} />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-60 transition group-hover:scale-125"
                    style={{ backgroundColor: a.soft }}
                  />
                  <span className="relative grid h-10 w-10 place-items-center rounded-xl sm:h-11 sm:w-11" style={{ backgroundColor: a.soft, color: a.ink }}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="relative mt-4 text-[26px] font-bold leading-none tracking-tight text-[#01202B] sm:text-[36px]">{s.value}</div>
                  <div className="relative mt-2 text-[13px] font-semibold text-[#01202B] sm:text-[15px]">{s.label}</div>
                  <div className="relative mt-0.5 text-[12px] text-slate-500 sm:text-[13px]">{s.note}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= BLOG ================= */}
      {blog}

      {/* ================= BRANCHES MAP ================= */}
      <BranchNetwork />

      {/* ================= COUNSELLING FORM ================= */}
      <section id="counselling" className="section scroll-mt-24 bg-[#F8F8F8]">
        <div className="container-page grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 lg:pt-2">
            <H2>
              Talk to our <Mark>experts</Mark>
            </H2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
              Not sure which batch fits? Our academic counsellors look at your class, goal and scores and suggest a plan —
              including your HGST scholarship options.
            </p>
            <div className="mt-8 rounded-xl bg-white p-5">
              <div className="text-[13px] text-slate-500">Or call us directly</div>
              <a href={telHref(PHONE)} className="mt-1 flex items-center gap-2.5 text-xl font-semibold text-[#01202B] hover:text-[#1E7330]">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ECF8EE] text-[#2E9E44]">
                  <Phone className="h-4 w-4" />
                </span>
                {PHONE}
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-[0_2px_12px_rgba(1,32,43,0.06)] sm:p-8 lg:col-span-7">
            <CounsellingForm />
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="section !pb-6 sm:!pb-8">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <H2 className="text-center">
            Frequently asked <Mark>questions</Mark>
          </H2>
          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {faqs.slice(0, 4).map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[15px] font-medium text-[#01202B] sm:text-base"
                  >
                    <span>{item.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }} className="shrink-0 text-slate-500">
                      <ChevronDown className="h-5 w-5" />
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
                        <div className="pb-5 text-sm leading-relaxed text-slate-700">{item.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Link href="/faq" className="inline-flex items-center gap-1 text-sm font-medium text-[#1E7330] hover:underline">
              See all FAQs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
