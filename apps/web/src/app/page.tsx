"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  FileText,
  GraduationCap,
  HeartHandshake,
  MessageSquareHeart,
  Play,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Video,
  X,
} from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { formatInr } from "@hind-guru/ui";
import {
  GuruAi2DCharacter,
  Mentor2DCharacter,
  Scholar2DCharacter,
} from "../components/characters/HindGuruCharacters";
import {
  FALLBACK_COURSES,
  FALLBACK_FACULTY,
  FALLBACK_LIVE_CLASSES,
  FALLBACK_SHORTS,
  webApi,
} from "../lib/webClient";

const HERO_TIPS = [
  "Learn. Practice. Achieve!",
  "Up to 90% Scholarship Open!",
  "Ask Guru AI 24/7 Doubts!",
  "NEET • IIT-JEE • CUET • CLAT",
];

const SUGGESTED_AI_PROMPTS = [
  "Explain Newton’s Laws in simple language.",
  "Solve this physics question step by step.",
  "Explain organic chemistry reactions.",
  "Create a seven-day revision plan.",
  "Generate ten NEET practice questions.",
];

const FAQ_ITEMS = [
  {
    q: "What courses does The Hind Guru Academy offer?",
    a: "We offer Four-Year, Two-Year, One-Year and Crash Courses for NEET-UG (Medical) and IIT-JEE (Mains & Advanced), Foundation programs for Classes 8th, 9th & 10th, The Knowledge Train Program for 11th pass students, CUET-UG & CLAT, and UPSC Civil Services.",
  },
  {
    q: "Where are The Hind Guru Academy campuses located?",
    a: "Our Head Office is at D-6, Thokar No. 3, Kalindi Kunj Road, Abul Fazal Enclave, Jamia Nagar, Okhla, New Delhi - 110025, with branches at Radiance Building D-307 (Okhla), VR Academy E-92 (South Ex Part 1), and The Hind Guru International School in Shamli (U.P.).",
  },
  {
    q: "Are scholarships available for admission?",
    a: "Yes! As published on thehindguru.com, deserving students can receive up to 90% scholarships, with a minimum 15% scholarship on qualifying.",
  },
  {
    q: "How do Guru AI, Guru Connect and Quick Meet work?",
    a: "Guru AI provides 24/7 academic concept explanations and study plans (currently running in Demo Adapter mode unless an external AI key is configured). Guru Connect lets students message assigned faculty securely without exposing personal phone numbers, and Guru Quick Meet lets you book conflict-free 1-on-1 doubt slots.",
  },
  {
    q: "Is the Android / iOS mobile app available?",
    a: "Our new unified React Native (Expo) mobile app foundation is built in this ecosystem and marked 'Coming soon' for public Play Store / App Store release.",
  },
];

export default function HomePage() {
  const [heroTipIdx, setHeroTipIdx] = useState(0);
  const [introOpen, setIntroOpen] = useState(false);
  const [courseFilter, setCourseFilter] = useState<string>("ALL");
  const [shortsFilter, setShortsFilter] = useState<string>("ALL");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Interactive Guru AI preview state
  const [aiSubject, setAiSubject] = useState("Physics");
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [aiMessages, setAiMessages] = useState<Array<{ id: string; role: "user" | "assistant"; content: string }>>([
    {
      id: "init-1",
      role: "assistant",
      content:
        "Hello! I am Guru AI (Demo Mode). Ask me any NEET, IIT-JEE, CUET, or Board exam concept, numerical, or 7-day revision plan!",
    },
  ]);

  const filteredCourses =
    courseFilter === "ALL"
      ? FALLBACK_COURSES.slice(0, 6)
      : FALLBACK_COURSES.filter((c) => c.category === courseFilter);

  const filteredShorts =
    shortsFilter === "ALL"
      ? FALLBACK_SHORTS
      : FALLBACK_SHORTS.filter((s) => s.category === shortsFilter);

  async function handleAskAi(promptText?: string) {
    const prompt = (promptText ?? aiInput).trim();
    if (!prompt || aiLoading) return;
    setAiInput("");
    setAiMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", content: prompt }]);
    setAiLoading(true);

    try {
      const res = await webApi.guruAi.ask({ subject: aiSubject, prompt });
      const last = res.data.messages[res.data.messages.length - 1];
      setAiMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: last?.content || "Demo reply ready." },
      ]);
    } catch {
      // Clean offline demo fallback when API server is not running
      setAiMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: `[Demo Mode • ${aiSubject}] Great question on "${prompt}"! Focus on core NCERT principles, break the problem into known variables, and practice 10 timed MCQs in our Test Series. (Start apps/api for live backend persistence.)`,
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  }

  function handleCopy(id: string, text: string) {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  }

  return (
    <div className="pb-10">
      {/* B. HERO SECTION */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24">
        {/* Ambient Glassmorphism Blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#363C7A]/20 blur-3xl" />
        <div className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-[#159BEF]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#FFD447]/20 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs font-bold text-[#363C7A]">
              <Sparkles className="h-3.5 w-3.5 text-[#FFD447]" />
              WELCOME TO {HIND_GURU_SITE_DATA.brand.name} • OKHLA, NEW DELHI
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#101828] leading-[1.1]">
              Learn.{" "}
              <span className="text-[#363C7A] underline decoration-[#FFD447] decoration-4 underline-offset-4">
                Practice.
              </span>{" "}
              Achieve.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              {HIND_GURU_SITE_DATA.brand.heroSupportingText}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#363C7A] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(54,60,122,0.38)] hover:bg-[#242856] transition"
              >
                Explore Courses <ArrowRight className="h-4 w-4 text-[#FFD447]" />
              </Link>
              <button
                type="button"
                onClick={() => setIntroOpen(true)}
                className="inline-flex items-center gap-2 rounded-2xl glass-card px-6 py-3.5 text-sm font-bold text-[#363C7A] hover:bg-white transition"
              >
                <Play className="h-4 w-4 fill-[#363C7A]" /> Watch Academy Intro
              </button>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#FFD447] px-5 py-3.5 text-sm font-extrabold text-[#363C7A] shadow-md hover:brightness-95 transition"
              >
                Demo Student Portal
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {HIND_GURU_SITE_DATA.stats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-2xl p-3.5 text-center">
                  <div className="text-2xl font-extrabold text-[#363C7A]">{stat.value}</div>
                  <div className="text-xs font-semibold text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Composition: Interactive 2D Character + Live Class Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 relative flex flex-col items-center"
          >
            <div className="glass-card rounded-3xl p-6 w-full max-w-md relative overflow-hidden">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-600">
                  <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
                  LIVE CLASS PREVIEW (DEMO)
                </span>
                <button
                  type="button"
                  onClick={() => setHeroTipIdx((i) => (i + 1) % HERO_TIPS.length)}
                  className="text-[11px] font-bold text-[#363C7A] underline"
                >
                  Tap Character Tip
                </button>
              </div>

              <div
                onClick={() => setHeroTipIdx((i) => (i + 1) % HERO_TIPS.length)}
                className="cursor-pointer flex justify-center py-2"
              >
                <Scholar2DCharacter message={HERO_TIPS[heroTipIdx]} />
              </div>

              <div className="mt-3 rounded-2xl bg-[#363C7A] text-white p-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold text-[#FFD447]">TODAY • BIOLOGY</div>
                  <div className="text-sm font-bold">NCERT Human Reproduction</div>
                  <div className="text-xs text-white/75">Mr. Danish Kalim (10+ Yrs Exp)</div>
                </div>
                <Link
                  href="/live-classes"
                  className="shrink-0 rounded-xl bg-[#FFD447] px-3.5 py-2 text-xs font-extrabold text-[#363C7A] hover:brightness-95"
                >
                  Join Demo
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* C. FOUR QUICK-ACCESS FEATURE CARDS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: "Guru Shorts",
              desc: "Quick concepts, NCERT mnemonics & 60-sec tricks in vertical video bites.",
              href: "/guru-shorts",
              icon: Play,
              badge: "Short Videos",
            },
            {
              title: "Guru AI",
              desc: "24/7 academic assistant for step-by-step Physics, Chem, Bio & Math help.",
              href: "/guru-ai",
              icon: Sparkles,
              badge: "Demo Adapter",
            },
            {
              title: "Guru Connect",
              desc: "Secure direct student-to-faculty doubt messaging without sharing phone numbers.",
              href: "/guru-connect",
              icon: MessageSquareHeart,
              badge: "Private Inbox",
            },
            {
              title: "Guru Quick Meet",
              desc: "Book 1-on-1 live doubt-solving sessions with conflict-free time slots.",
              href: "/guru-quick-meet",
              icon: Video,
              badge: "1-on-1 Booking",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
            >
              <Link href={item.href} className="block h-full glass-card glass-card-hover shimmer-card rounded-3xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-12 w-12 rounded-2xl bg-[#363C7A] text-[#FFD447] flex items-center justify-center shadow-md">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-[#363C7A]/10 px-3 py-1 text-[11px] font-bold text-[#363C7A]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-[#101828]">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* D. EXPLORE COURSES CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#363C7A]">
              CAREER-SHAPING PROGRAMS
            </span>
            <h2 className="text-3xl font-extrabold text-[#101828] mt-1">
              Explore Exam Categories
            </h2>
          </div>
          <Link href="/courses" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#363C7A] hover:underline">
            View All Courses <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { code: "NEET", title: "NEET-UG", sub: "Medical • 180 MCQs" },
            { code: "IIT_JEE", title: "IIT-JEE", sub: "Mains & Advanced" },
            { code: "FOUNDATION", title: "Class 8–10", sub: "Boards + AMU/JMI" },
            { code: "CUET_CLAT", title: "CUET & CLAT", sub: "DU, JMI & 22 NLUs" },
            { code: "UPSC", title: "UPSC CSE", sub: "GS + CSAT" },
            { code: "TEST_SERIES", title: "Test Series", sub: "IIT & NEET Mocks" },
          ].map((cat) => (
            <Link
              key={cat.code}
              href={cat.code === "TEST_SERIES" ? "/test-series" : `/courses?category=${cat.code}`}
              className="glass-card glass-card-hover rounded-2xl p-4 text-center"
            >
              <div className="mx-auto mb-3 h-11 w-11 rounded-2xl bg-[#363C7A]/10 text-[#363C7A] flex items-center justify-center font-extrabold">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="font-extrabold text-sm text-[#101828]">{cat.title}</div>
              <div className="text-xs text-slate-500 mt-0.5">{cat.sub}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* E. POPULAR COURSES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-[#101828]">Popular Programs & Batches</h2>
            <p className="text-sm text-slate-600 mt-1">
              Authentic programs from thehindguru.com • Batch schedules & prices labelled as Demo until verified.
            </p>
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
              <button
                key={val}
                type="button"
                onClick={() => setCourseFilter(val!)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  courseFilter === val
                    ? "bg-[#363C7A] text-white shadow-md"
                    : "glass-card text-[#363C7A] hover:bg-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div key={course.id} className="glass-card glass-card-hover shimmer-card rounded-3xl overflow-hidden flex flex-col">
              <div className="h-44 bg-[#363C7A] relative overflow-hidden">
                <img
                  src={course.thumbnailUrl}
                  alt={course.title}
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#363C7A]/90 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="rounded-full bg-[#FFD447] px-3 py-1 text-[11px] font-extrabold text-[#363C7A]">
                    {course.category.replace("_", " ")}
                  </span>
                  <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#363C7A]">
                    Demo Batch
                  </span>
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white text-xs font-semibold">
                  {course.batchLabel} • {course.classEligibility}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-extrabold text-[#101828] leading-snug">{course.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2">{course.subtitle}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs bg-[#363C7A]/5 rounded-2xl p-2.5">
                  <div>
                    <div className="font-extrabold text-[#363C7A]">{course.durationLabel}</div>
                    <div className="text-slate-500">Duration</div>
                  </div>
                  <div>
                    <div className="font-extrabold text-[#363C7A]">{course.lectureCount}+</div>
                    <div className="text-slate-500">Lectures</div>
                  </div>
                  <div>
                    <div className="font-extrabold text-[#363C7A]">{course.testCount}</div>
                    <div className="text-slate-500">Tests</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#363C7A]/10">
                  <div>
                    <div className="text-base font-extrabold text-[#363C7A]">
                      {formatInr(course.priceInr)}
                    </div>
                    <div className="text-[11px] text-slate-500">Up to 90% Scholarship</div>
                  </div>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="rounded-xl bg-[#363C7A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#242856] transition"
                  >
                    Course Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* F. LIVE CLASSES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-indigo rounded-3xl p-6 sm:p-10 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Mentor2DCharacter />
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD447] px-3 py-1 text-[11px] font-extrabold text-[#363C7A]">
                  LIVE & UPCOMING SCHEDULE (DEMO)
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">Interactive Live Classes</h2>
                <p className="text-sm text-white/80 mt-1">
                  Daily lectures, live doubt clearance & automatic recorded playback.
                </p>
              </div>
            </div>
            <Link
              href="/live-classes"
              className="shrink-0 rounded-2xl bg-white text-[#363C7A] px-5 py-3 text-xs font-extrabold hover:bg-[#FFD447] transition"
            >
              Full Live Schedule
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FALLBACK_LIVE_CLASSES.map((cls) => (
              <div
                key={cls.id}
                className="rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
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
                  <h3 className="font-bold text-base leading-snug">{cls.title}</h3>
                  <p className="text-xs text-white/75 mt-1">Topic: {cls.topic}</p>
                </div>
                <div className="flex items-center justify-between text-xs pt-3 border-t border-white/15">
                  <div>
                    <div className="font-bold">{cls.facultyName}</div>
                    <div className="text-white/70 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {cls.startsAt}
                    </div>
                  </div>
                  <Link
                    href="/live-classes"
                    className="rounded-xl bg-[#FFD447] px-3.5 py-2 font-extrabold text-[#363C7A]"
                  >
                    Join
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. GURU AI SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <GuruAi2DCharacter thinking={aiLoading} />
              <div>
                <span className="rounded-full bg-[#363C7A]/10 px-3 py-1 text-[11px] font-extrabold text-[#363C7A]">
                  24/7 ACADEMIC ASSISTANT • DEMO MODE
                </span>
                <h2 className="text-3xl font-extrabold text-[#101828] mt-2">Meet Guru AI</h2>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Get instant concept explanations, step-by-step derivations, organic reaction mechanisms, and personalized 7-day revision schedules. Powered by a provider-independent backend adapter (Demo Mode active when API keys are absent).
            </p>
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#363C7A] uppercase tracking-wider">Try Suggested Prompts:</div>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_AI_PROMPTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handleAskAi(p)}
                    className="text-left text-xs rounded-xl border border-[#363C7A]/20 bg-white/80 px-3 py-2 text-[#363C7A] font-semibold hover:bg-[#363C7A] hover:text-white transition"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <Link href="/guru-ai" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#363C7A] hover:underline">
              Open Full Guru AI Workspace <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white/85 border border-[#363C7A]/15 shadow-inner p-4 sm:p-5 flex flex-col h-[420px]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-extrabold text-[#363C7A]">Guru AI Tutor (Demo Adapter)</span>
              </div>
              <select
                aria-label="Select subject"
                value={aiSubject}
                onChange={(e) => setAiSubject(e.target.value)}
                className="rounded-xl border border-[#363C7A]/20 bg-white px-3 py-1 text-xs font-bold text-[#363C7A]"
              >
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Biology">Biology</option>
                <option value="Mathematics">Mathematics</option>
                <option value="CUET">CUET / CLAT</option>
              </select>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1">
              {aiMessages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line ${
                      m.role === "user"
                        ? "bg-[#363C7A] text-white"
                        : "bg-[#EAF5FF] text-[#101828] border border-[#363C7A]/10"
                    }`}
                  >
                    {m.content}
                    {m.role === "assistant" && (
                      <div className="mt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleCopy(m.id, m.content)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#363C7A] hover:underline"
                        >
                          {copiedId === m.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          {copiedId === m.id ? "Copied" : "Copy"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div className="text-xs font-semibold text-[#363C7A] animate-pulse">
                  Guru AI is thinking...
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAskAi();
              }}
              className="pt-3 border-t border-slate-200 flex gap-2"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask a Physics, Chemistry, Biology or Math doubt..."
                className="flex-1 rounded-xl border border-[#363C7A]/25 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#363C7A]"
              />
              <button
                type="submit"
                disabled={aiLoading}
                className="rounded-xl bg-[#363C7A] px-4 py-2.5 text-white font-bold hover:bg-[#242856] disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* H. GURU SHORTS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-[#101828]">Guru Shorts — 60s Exam Hacks</h2>
            <p className="text-sm text-slate-600 mt-1">Bite-sized vertical concept boosters by Hind Guru faculty (Demo Feed).</p>
          </div>
          <div className="flex items-center gap-2">
            {["ALL", "NEET", "IIT_JEE"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setShortsFilter(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${
                  shortsFilter === cat ? "bg-[#363C7A] text-white" : "glass-card text-[#363C7A]"
                }`}
              >
                {cat === "ALL" ? "All" : cat.replace("_", " ")}
              </button>
            ))}
            <Link href="/guru-shorts" className="text-xs font-extrabold text-[#363C7A] ml-2 hover:underline">
              Explore All →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredShorts.map((s) => (
            <Link
              key={s.id}
              href="/guru-shorts"
              className="group relative rounded-3xl overflow-hidden h-80 bg-[#363C7A] shadow-lg"
            >
              <img
                src={s.thumbnailUrl}
                alt={s.title}
                className="h-full w-full object-cover opacity-80 group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#242856] via-[#242856]/30 to-transparent" />
              <div className="absolute top-3 left-3 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-white">
                {s.subject} • {s.durationSeconds}s
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-12 w-12 rounded-full bg-[#FFD447] text-[#363C7A] flex items-center justify-center shadow-xl group-hover:scale-110 transition">
                  <Play className="h-5 w-5 fill-[#363C7A]" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="font-extrabold text-sm leading-snug">{s.title}</div>
                <div className="text-xs text-white/80 mt-1">{s.facultyName}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* I & J. GURU CONNECT & GURU QUICK MEET */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-3xl p-7 space-y-5">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#363C7A]/10 px-3 py-1 text-xs font-bold text-[#363C7A]">
              GURU CONNECT
            </span>
            <Link href="/guru-connect" className="text-xs font-bold text-[#363C7A] hover:underline">
              Open Inbox →
            </Link>
          </div>
          <h3 className="text-2xl font-extrabold text-[#101828]">Direct Student-to-Faculty Messaging</h3>
          <p className="text-sm text-slate-600">
            Ask doubts directly to our experienced Gurus from Jamia Nagar & Okhla campus without sharing personal phone numbers.
          </p>
          <div className="space-y-3">
            {FALLBACK_FACULTY.slice(0, 3).map((f) => (
              <div key={f.id} className="flex items-center justify-between rounded-2xl bg-white/80 p-3.5 border border-[#363C7A]/10">
                <div className="flex items-center gap-3">
                  <img src={f.imageUrl} alt={f.name} className="h-11 w-11 rounded-full object-cover border-2 border-[#363C7A]" />
                  <div>
                    <div className="font-bold text-sm text-[#101828]">{f.name}</div>
                    <div className="text-xs text-slate-500">{f.subject} • {f.experienceYears}+ yrs exp</div>
                  </div>
                </div>
                <Link
                  href="/guru-connect"
                  className="rounded-xl bg-[#363C7A] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#242856]"
                >
                  Ask a Doubt
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-3xl p-7 space-y-5">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#FFD447] px-3 py-1 text-xs font-extrabold text-[#363C7A]">
              GURU QUICK MEET
            </span>
            <Link href="/guru-quick-meet" className="text-xs font-bold text-[#363C7A] hover:underline">
              Full Calendar →
            </Link>
          </div>
          <h3 className="text-2xl font-extrabold text-[#101828]">1-on-1 Live Doubt Video Sessions</h3>
          <p className="text-sm text-slate-600">
            Select a faculty mentor, pick an open 20-minute time slot, and reserve a double-booking-protected video room (Demo Adapter).
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FALLBACK_FACULTY.slice(0, 4).map((f) => (
              <div key={f.id} className="rounded-2xl bg-white/80 p-3.5 border border-[#363C7A]/10 space-y-2">
                <div className="font-bold text-sm text-[#101828]">{f.name}</div>
                <div className="text-xs text-[#363C7A] font-semibold">{f.subject}</div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {f.availability}
                </div>
                <Link
                  href="/guru-quick-meet"
                  className="inline-block w-full text-center rounded-xl border border-[#363C7A] py-1.5 text-xs font-bold text-[#363C7A] hover:bg-[#363C7A] hover:text-white transition"
                >
                  Book 20-Min Slot
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* K. WHY HIND GURU (AUTHENTIC FROM THEHINDGURU.COM) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#363C7A]">WHY THE HIND GURU ACADEMY</span>
          <h2 className="text-3xl font-extrabold text-[#101828] mt-2">
            Built on Academic Integrity, Discipline & Personal Mentorship
          </h2>
          <p className="text-sm text-slate-600 mt-2">{HIND_GURU_SITE_DATA.about.coreValueHeadline}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {[
            { icon: BookOpen, ...HIND_GURU_SITE_DATA.highlights[0]! },
            { icon: Award, ...HIND_GURU_SITE_DATA.highlights[1]! },
            { icon: ShieldCheck, ...HIND_GURU_SITE_DATA.highlights[2]! },
            { icon: HeartHandshake, ...HIND_GURU_SITE_DATA.highlights[3]! },
          ].map((h) => (
            <div key={h.id} className="glass-card rounded-3xl p-6 space-y-3">
              <div className="h-11 w-11 rounded-2xl bg-[#363C7A] text-[#FFD447] flex items-center justify-center">
                <h.icon className="h-5 w-5" />
              </div>
              <h3 className="font-extrabold text-base text-[#101828]">{h.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{h.description}</p>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {HIND_GURU_SITE_DATA.facilities.map((fac) => (
            <div key={fac} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
              <CheckCircle2 className="h-4 w-4 text-[#159B72] shrink-0 mt-0.5" />
              <span>{fac}</span>
            </div>
          ))}
        </div>
      </section>

      {/* L & M. RESULTS & AUTHENTIC TESTIMONIALS FROM THEHINDGURU.COM */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="glass-indigo rounded-3xl p-8 text-white flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-[#FFD447]">
              ACHIEVEMENTS & TESTIMONIALS • THEHINDGURU.COM
            </span>
            <h2 className="text-3xl font-extrabold">What Our Students Say</h2>
            <p className="text-sm text-white/80">
              Authentic student voices published on thehindguru.com alongside our 100+ years collective faculty mentorship.
            </p>
          </div>
          <Link
            href="/results"
            className="shrink-0 rounded-2xl bg-[#FFD447] px-6 py-3 text-sm font-extrabold text-[#363C7A]"
          >
            View Results & Toppers
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {HIND_GURU_SITE_DATA.testimonials.slice(0, 6).map((t) => (
            <div key={t.id} className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-4">
              <p className="text-sm text-slate-700 leading-relaxed">“{t.quote}”</p>
              <div className="flex items-center gap-3 pt-3 border-t border-[#363C7A]/10">
                <div className="h-9 w-9 rounded-full bg-[#363C7A] text-[#FFD447] flex items-center justify-center font-extrabold text-sm">
                  {t.studentName[0]}
                </div>
                <div>
                  <div className="font-extrabold text-sm text-[#101828]">{t.studentName}</div>
                  <div className="text-[11px] text-slate-500">The Hind Guru Academy Student</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* N. REACT NATIVE MOBILE APP PROMOTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="glass-card rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#363C7A]/10 px-3 py-1 text-xs font-extrabold text-[#363C7A]">
              <Smartphone className="h-3.5 w-3.5" /> ANDROID & iOS REACT NATIVE APP • COMING SOON
            </span>
            <h2 className="text-3xl font-extrabold text-[#101828]">
              Study Anywhere with Hind Guru Mobile (Expo React Native)
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our cross-platform React Native foundation in <code className="text-[#363C7A] font-semibold">apps/mobile</code> shares types, validation, and APIs with the web platform — bringing Continue Learning, Live Classes, Test Series, Guru AI, Guru Shorts, and Quick Meet to your pocket.
            </p>
            <div className="flex flex-wrap gap-2.5 text-xs font-bold text-[#363C7A]">
              {["Continue Learning", "Live Classes", "Test Series", "Guru AI", "Study Materials"].map((feat) => (
                <span key={feat} className="rounded-xl bg-[#363C7A]/10 px-3.5 py-2">
                  ✓ {feat}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-64 rounded-[36px] border-4 border-[#363C7A] bg-gradient-to-b from-[#363C7A] to-[#242856] p-4 text-white shadow-2xl">
              <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-white/30" />
              <div className="rounded-2xl bg-white/10 backdrop-blur-md p-3.5 space-y-2.5">
                <div className="text-[10px] font-bold text-[#FFD447]">HIND GURU MOBILE (COMING SOON)</div>
                <div className="text-sm font-extrabold">Welcome back, Scholar!</div>
                <div className="rounded-xl bg-white/15 p-2.5 text-xs">
                  <div className="font-bold">NEET Biology • 68% Done</div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-white/20 overflow-hidden">
                    <div className="h-full w-2/3 bg-[#FFD447]" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-center">
                  <div className="rounded-xl bg-white/15 py-2">Guru AI</div>
                  <div className="rounded-xl bg-[#FFD447] text-[#363C7A] py-2">Tests</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O. FAQ ACCORDION */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-[#101828]">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => (
            <div key={item.q} className="glass-card rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#101828]"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 text-[#363C7A] shrink-0 transition-transform ${
                    openFaq === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* P. FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
        <div className="glass-indigo rounded-3xl p-8 sm:p-12 text-center text-white space-y-5">
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Start Your Preparation with Hind Guru Today!
          </h2>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl mx-auto">
            Join our New Delhi or Shamli campuses or begin online with NEET, IIT-JEE, Foundation, CUET & CLAT courses — backed by up to 90% scholarships.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/register"
              className="rounded-2xl bg-[#FFD447] px-7 py-3.5 text-sm font-extrabold text-[#363C7A] shadow-lg hover:brightness-95"
            >
              Join Now — Student Registration
            </Link>
            <Link
              href="/contact"
              className="rounded-2xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/20"
            >
              Visit Okhla / South Ex Campus
            </Link>
          </div>
        </div>
      </section>

      {/* INTRO VIDEO MODAL */}
      {introOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-xl w-full p-6 space-y-4 bg-white">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-[#363C7A]">The Hind Guru Academy — Intro</h3>
              <button
                type="button"
                onClick={() => setIntroOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#363C7A] text-white p-6 text-center space-y-3">
              <Users className="h-10 w-10 text-[#FFD447] mx-auto" />
              <div className="font-bold">Official YouTube Introduction</div>
              <p className="text-xs text-white/80">
                Watch our campus story & student mentorship message on The Hind Guru Academy official YouTube channel.
              </p>
              <a
                href={HIND_GURU_SITE_DATA.brand.youtubeIntroUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FFD447] px-5 py-2.5 text-xs font-extrabold text-[#363C7A]"
              >
                <Play className="h-4 w-4" /> Open on YouTube
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
