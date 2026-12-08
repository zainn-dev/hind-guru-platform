"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpenCheck,
  Building2,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FileDown,
  GraduationCap,
  Library,
  Lock,
  MapPin,
  MessagesSquare,
  Phone,
  PlayCircle,
  ShieldCheck,
  Users,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";
import { formatInr } from "@hind-guru/ui";
import type { Course, ExamCategory } from "@hind-guru/types";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { FALLBACK_COURSES, FALLBACK_FACULTY, getSavedSession, webApi } from "../../../lib/webClient";
import { Mark } from "../../../components/Mark";
import { TeacherCard } from "../../../components/TeacherCard";
import { CourseCard } from "../../../components/CourseCard";
import { CounsellingForm } from "../../../components/CounsellingForm";
import { ResultsShowcase, type ResultsTab } from "../../../components/home/ResultsShowcase";

const PROSPECTUS_PDF = "/docs/hind-guru-prospectus-2026.pdf";
const PHONE = HIND_GURU_SITE_DATA.contact.phones[0]!;
const P26 = HIND_GURU_SITE_DATA.prospectus2026;

const CATEGORY: Record<
  ExamCategory,
  { label: string; goal: string; results: ResultsTab; subjects: string[]; batches: number[] }
> = {
  NEET: { label: "NEET-UG", goal: "NEET-UG", results: "NEET", subjects: ["Physics", "Chemistry", "Botany", "Zoology"], batches: [0, 1, 2, 8] },
  IIT_JEE: { label: "IIT-JEE", goal: "IIT-JEE", results: "IIT-JEE", subjects: ["Physics", "Chemistry", "Mathematics"], batches: [0, 1, 2, 8] },
  FOUNDATION: { label: "Foundation", goal: "Foundation / Boards", results: "Class 10", subjects: ["Mathematics", "Science", "Mental Ability", "English"], batches: [3, 4, 5] },
  BOARD: { label: "Boards", goal: "Foundation / Boards", results: "Class 10", subjects: ["Mathematics", "Science", "English"], batches: [3, 4, 5] },
  CUET_CLAT: {
    label: "CUET & CLAT",
    goal: "CUET & CLAT",
    results: "All",
    subjects: ["English", "Legal Reasoning", "Logical Reasoning", "GK & Current Affairs", "Quantitative Techniques"],
    batches: [6, 7, 8],
  },
  UPSC: { label: "UPSC", goal: "UPSC", results: "All", subjects: ["History", "Polity", "Geography", "Economy", "Current Affairs", "CSAT"], batches: [6, 7, 8] },
  TEST_SERIES: { label: "Test Series", goal: "HGST Scholarship", results: "All", subjects: ["Full syllabus mocks", "Chapter tests", "PYQs"], batches: [7, 8] },
};

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "syllabus", label: "Syllabus" },
  { id: "teachers", label: "Teachers" },
  { id: "batches", label: "Batches" },
  { id: "results", label: "Results" },
  { id: "campus", label: "Campus & hostel" },
  { id: "faqs", label: "FAQs" },
] as const;

function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`text-[24px] sm:text-[28px] lg:text-[32px] font-semibold leading-[1.3] text-[#01202B] ${className}`}>{children}</h2>;
}

export default function CourseDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const findLocal = (slug?: string) => FALLBACK_COURSES.find((c) => c.slug === slug || c.id === slug) || null;
  const [course, setCourse] = useState<Course | null>(() => findLocal(params.slug));
  const [lookupDone, setLookupDone] = useState(false);
  const [openModule, setOpenModule] = useState<string | null>(() => findLocal(params.slug)?.modules[0]?.id ?? null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [previewLesson, setPreviewLesson] = useState<string | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState<string | null>(null);
  const [active, setActive] = useState<string>("overview");

  useEffect(() => {
    if (!params.slug) return;
    let alive = true;
    webApi.courses
      .bySlug(params.slug)
      .then((res) => {
        if (!alive) return;
        setCourse(res.data);
        setOpenModule(res.data.modules[0]?.id || null);
      })
      .catch(() => {
        /* keep the local copy (if any) */
      })
      .finally(() => alive && setLookupDone(true));
    return () => {
      alive = false;
    };
  }, [params.slug]);

  // Highlight the section tab that is currently in view.
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-170px 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [course?.id]);

  // Lift floating widgets above the mobile sticky bar while this page is open.
  useEffect(() => {
    document.documentElement.classList.add("has-bottom-bar");
    return () => document.documentElement.classList.remove("has-bottom-bar");
  }, []);

  if (!course) {
    if (!lookupDone) {
      return <div className="container-page py-32 text-center text-sm text-slate-500">Loading course…</div>;
    }
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-2xl font-semibold text-[#01202B]">We couldn&apos;t find that course</h1>
        <p className="mt-2 text-[15px] text-slate-700">It may have been renamed. Browse all our programmes instead.</p>
        <Link href="/courses" className="btn-primary mt-6">
          Browse all courses
        </Link>
      </div>
    );
  }

  const cat = CATEGORY[course.category] ?? CATEGORY.NEET;
  const assigned = FALLBACK_FACULTY.filter((f) => course.facultyIds.includes(f.id));
  const teachers = assigned.length ? assigned : FALLBACK_FACULTY.slice(0, 4);
  const batches = cat.batches.map((i) => P26.coursesOffered[i]).filter(Boolean) as (typeof P26.coursesOffered)[number][];
  const related = [
    ...FALLBACK_COURSES.filter((c) => c.id !== course.id && c.category === course.category),
    ...FALLBACK_COURSES.filter((c) => c.id !== course.id && c.category !== course.category),
  ]
    .filter((c, i, arr) => arr.findIndex((x) => x.id === c.id) === i)
    .slice(0, 3);

  const facts: Array<{ icon: LucideIcon; value: string; label: string }> = [
    { icon: Clock, value: course.durationLabel, label: "Duration" },
    { icon: Video, value: `${course.lectureCount}+`, label: "Lectures" },
    { icon: ClipboardCheck, value: String(course.testCount), label: "Tests" },
    { icon: GraduationCap, value: course.classEligibility, label: "Eligibility" },
  ];

  const highlights: Array<{ icon: LucideIcon; title: string; text: string; bg: string; fg: string }> = [
    { icon: Video, title: `${course.lectureCount}+ classroom lectures`, text: "Daily lectures with structured NCERT revision plans.", bg: "#E9E5FF", fg: "#5B3FD6" },
    { icon: ClipboardCheck, title: `${course.testCount} tests`, text: "Weekly NTA-pattern tests with detailed analysis.", bg: "#FFF1DB", fg: "#C46A00" },
    { icon: MessagesSquare, title: "1-on-1 doubt sessions", text: "Ask your teacher directly — in class or after it.", bg: "#D5F8EA", fg: "#08805A" },
    { icon: Users, title: "Regular parent feedback", text: "Parents get progress and test reports through the year.", bg: "#FCE4EF", fg: "#C02E6E" },
    { icon: Library, title: "1,000+ book library", text: "Reading room with reference books and past papers.", bg: "#DDEBFF", fg: "#2F6FE4" },
    { icon: Building2, title: "Separate campuses", text: "Separate boys’ and girls’ campuses in Okhla, plus Shams Hostel.", bg: "#FFF6CC", fg: "#8A6200" },
  ];

  const faqs = [
    {
      q: `Who can join this course?`,
      a: `${course.title} is for ${course.classEligibility} students. ${course.subtitle}`,
    },
    {
      q: "How long is the course, and how many tests are there?",
      a: `The course runs for ${course.durationLabel} with ${course.lectureCount}+ lectures and ${course.testCount} tests, plus daily practice sheets and doubt sessions.`,
    },
    {
      q: "What is the fee? Is a scholarship available?",
      a: `${
        course.priceInr !== null ? `The listed fee is ${formatInr(course.priceInr)}. ` : "The fee depends on the batch and campus — our counsellors will share the exact structure. "
      }Through the Hind Guru Scholarship Test (HGST) and merit criteria, students can get up to 100% off the tuition fee. ${course.scholarshipNote}.`,
    },
    {
      q: "Are classes offline or online?",
      a: "Classes run at our Okhla campuses (separate for boys and girls) with doubt support throughout. Live online batches with recordings start from June.",
    },
    {
      q: "Is a hostel available for outstation students?",
      a: `Yes — ${P26.hostel.name} has separate hostels for girls and boys with ${P26.hostel.facilities.slice(0, 3).join(", ").toLowerCase()} and more.`,
    },
  ];

  async function handleEnroll() {
    const session = getSavedSession();
    if (!session) {
      router.push("/login");
      return;
    }
    setCheckoutStatus("Processing your enrolment…");
    try {
      const orderRes = await webApi.payments.createOrder(course!.id);
      await webApi.payments.verifyDemo(orderRes.data.id, "PAID");
      setCheckoutStatus("Enrolment confirmed! Taking you to your dashboard…");
      setTimeout(() => router.push("/dashboard"), 1200);
    } catch {
      setCheckoutStatus("Enrolment request saved. Our admissions team will call you to complete the process.");
    }
  }

  return (
    <div>
      {/* ================= HERO ================= */}
      <section className="bg-[#F8F8F8]">
        <div className="container-page py-6 sm:py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[13px] text-slate-500">
            <Link href="/" className="hover:text-[#1E7330]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <Link href="/courses" className="hover:text-[#1E7330]">
              Courses
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate text-[#01202B]">{cat.label}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 xl:col-span-8">
              <div className="flex flex-wrap gap-2 text-[13px]">
                <span className="rounded-md bg-[#FFD447] px-2.5 py-0.5 font-semibold text-[#01202B]">{cat.label}</span>
                <span className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[#01202B]">{course.batchLabel}</span>
              </div>
              <h1 className="mt-4 text-[28px] font-semibold leading-[1.25] text-[#01202B] sm:text-[36px] lg:text-[40px]">{course.title}</h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-700 sm:text-base">{course.subtitle}</p>

              <dl className="mt-7 grid grid-cols-2 overflow-hidden rounded-xl border border-slate-200 bg-white sm:grid-cols-4">
                {facts.map((f, n) => (
                  <div
                    key={f.label}
                    className={`flex items-start gap-3 p-4 ${n % 2 === 1 ? "border-l border-slate-200" : ""} ${n >= 2 ? "border-t border-slate-200 sm:border-t-0" : ""} ${
                      n === 2 ? "sm:border-l" : ""
                    }`}
                  >
                    <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-[#2E9E44]" strokeWidth={1.8} />
                    <div className="min-w-0">
                      <dd className="text-[15px] font-semibold leading-snug text-[#01202B]">{f.value}</dd>
                      <dt className="text-[12px] text-slate-500">{f.label}</dt>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#counselling" className="btn-primary">
                  Book free counselling
                </a>
                <a href={PROSPECTUS_PDF} download="The-Hind-Guru-Academy-Prospectus-2026.pdf" className="btn-secondary">
                  <FileDown className="h-4 w-4" /> Download prospectus
                </a>
              </div>
            </div>

            {/* Enrol card */}
            <aside className="overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgba(1,32,43,0.08)] ring-1 ring-slate-100 lg:col-span-5 xl:col-span-4">
              <img src={course.thumbnailUrl} alt="" aria-hidden="true" className="aspect-[16/9] w-full bg-[#ECF8EE] object-cover" />
              <div className="p-5 sm:p-6">
                <div className="text-[13px] text-slate-500">Fee &amp; scholarship</div>
                {course.priceInr !== null ? (
                  <div className="mt-1 text-[26px] font-semibold text-[#01202B]">{formatInr(course.priceInr)}</div>
                ) : (
                  <div className="mt-1 text-[22px] font-semibold leading-snug text-[#01202B]">
                    Up to <span className="text-[#2E9E44]">100% off</span> with HGST
                  </div>
                )}
                <div className="mt-1 text-[13px] text-slate-500">{course.scholarshipNote}</div>

                <button type="button" onClick={() => setCheckoutOpen(true)} className="btn-primary mt-5 w-full">
                  Enrol now
                </button>
                <a href={`tel:${PHONE}`} className="btn-secondary mt-3 w-full">
                  <Phone className="h-4 w-4" /> Call {PHONE}
                </a>

                <ul className="mt-5 space-y-2 border-t border-dashed border-slate-200 pt-5 text-[14px] text-slate-700">
                  {["Free counselling session", "Separate boys’ & girls’ campuses", "Hostel available in Okhla"].map((t) => (
                    <li key={t} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#2E9E44]" strokeWidth={2.5} /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ================= SECTION TABS ================= */}
      <div className="sticky top-24 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="container-page flex items-center justify-between gap-4">
          <nav aria-label="Course sections" className="no-scrollbar -mb-px flex gap-6 overflow-x-auto">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`shrink-0 border-b-2 py-3.5 text-[14px] transition ${
                  active === s.id ? "border-[#2E9E44] font-medium text-[#01202B]" : "border-transparent text-slate-500 hover:text-[#01202B]"
                }`}
              >
                {s.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setCheckoutOpen(true)}
            className="hidden shrink-0 rounded-lg bg-[#2E9E44] px-4 py-2 text-[14px] font-medium text-white shadow-[0_2px_0_#1E7330] hover:bg-[#1E7330] lg:block"
          >
            Enrol now
          </button>
        </div>
      </div>

      {/* ================= OVERVIEW ================= */}
      <section id="overview" className="section scroll-mt-40">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2>
              About this <Mark>course</Mark>
            </H2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-700">{course.description}</p>
          </div>
          <div className="lg:col-span-7">
            <h3 className="text-lg font-semibold text-[#01202B]">What you&apos;ll get</h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {course.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 rounded-xl bg-[#F8F8F8] p-4 text-[14px] leading-relaxed text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2E9E44] text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container-page mt-14">
          <h3 className="text-lg font-semibold text-[#01202B]">Course highlights</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="flex items-start gap-4 rounded-xl p-5" style={{ backgroundColor: h.bg }}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                  <h.icon className="h-5 w-5" style={{ color: h.fg }} strokeWidth={1.8} />
                </span>
                <div>
                  <div className="text-[15px] font-semibold text-[#01202B]">{h.title}</div>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-700">{h.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SYLLABUS ================= */}
      <section id="syllabus" className="section scroll-mt-40 bg-[#F8F8F8]">
        <div className="container-page">
          <H2>
            What you&apos;ll <Mark>study</Mark>
          </H2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {cat.subjects.map((s) => (
              <span key={s} className="rounded-md border border-[#BFE5C8] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#1E7330]">
                {s}
              </span>
            ))}
          </div>

          {course.modules.length > 0 ? (
            <div className="mt-8 space-y-3">
              {course.modules.map((mod, mi) => {
                const isOpen = openModule === mod.id;
                return (
                  <div key={mod.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenModule(isOpen ? null : mod.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                    >
                      <span className="flex items-center gap-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ECF8EE] text-[14px] font-semibold text-[#1E7330]">
                          {String(mi + 1).padStart(2, "0")}
                        </span>
                        <span>
                          <span className="block text-[15px] font-semibold text-[#01202B]">{mod.title}</span>
                          <span className="text-[13px] text-slate-500">
                            {mod.subject} · {mod.lessons.length} lessons
                          </span>
                        </span>
                      </span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-slate-500 transition ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden border-t border-slate-100"
                        >
                          {mod.lessons.map((les) => (
                            <li key={les.id} className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-3 text-[14px] last:border-0">
                              <span className="flex min-w-0 items-center gap-3">
                                {les.isFreePreview ? (
                                  <PlayCircle className="h-4 w-4 shrink-0 text-[#2E9E44]" />
                                ) : (
                                  <Lock className="h-4 w-4 shrink-0 text-slate-400" />
                                )}
                                <span className="text-slate-700">{les.title.replace(/\s*\(Free Preview\)\s*$/i, "")}</span>
                              </span>
                              {les.isFreePreview ? (
                                <button
                                  type="button"
                                  onClick={() => setPreviewLesson(les.title.replace(/\s*\(Free Preview\)\s*$/i, ""))}
                                  className="shrink-0 rounded-md border border-[#BFE5C8] px-2.5 py-1 text-[12px] font-medium text-[#1E7330] hover:bg-[#ECF8EE]"
                                >
                                  Free preview · {les.durationMinutes}m
                                </button>
                              ) : (
                                <span className="shrink-0 text-[12px] text-slate-500">{les.durationMinutes} min</span>
                              )}
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ECF8EE] text-[#2E9E44]">
                  <BookOpenCheck className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[15px] font-semibold text-[#01202B]">Chapter-wise schedule</div>
                  <p className="mt-0.5 text-[14px] text-slate-700">The full chapter plan and test calendar are shared at admission orientation.</p>
                </div>
              </div>
              <a href={PROSPECTUS_PDF} download="The-Hind-Guru-Academy-Prospectus-2026.pdf" className="btn-secondary shrink-0">
                <FileDown className="h-4 w-4" /> Prospectus 2026
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ================= TEACHERS ================= */}
      <section id="teachers" className="section scroll-mt-40">
        <div className="container-page">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <H2>
              Learn from our <Mark>teachers</Mark>
            </H2>
            <Link href="/faculty" className="btn-secondary self-start md:self-auto">
              All teachers
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {teachers.slice(0, 4).map((f) => (
              <TeacherCard key={f.id} f={f} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= BATCHES ================= */}
      <section id="batches" className="section scroll-mt-40 bg-[#F8F8F8]">
        <div className="container-page">
          <H2>
            Batches &amp; <Mark>admission</Mark> phases
          </H2>
          <p className="mt-3 text-[15px] text-slate-700">Admissions for 2026–27 run in two phases. Pick the batch that matches your class.</p>
          <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
            {batches.map((b, n) => (
              <div
                key={b.title}
                className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${n > 0 ? "border-t border-slate-200" : ""}`}
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF4CC] text-[#8A6200]">
                    <CalendarClock className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <div className="text-[15px] font-semibold text-[#01202B]">{b.title}</div>
                    <p className="mt-0.5 text-[14px] text-slate-700">{b.detail}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pl-14 sm:pl-0">
                  <span className="whitespace-nowrap rounded-md bg-[#ECF8EE] px-2.5 py-1 text-[12px] font-medium text-[#1E7330]">{b.timing}</span>
                  <a href="#counselling" className="whitespace-nowrap text-[14px] font-medium text-[#1E7330] hover:underline">
                    Enquire
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* HGST strip */}
          <div className="mt-6 flex flex-col gap-4 rounded-xl bg-[#FFF6D6] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <div className="text-[17px] font-semibold text-[#01202B]">Get up to 100% off your tuition fee</div>
              <p className="mt-1 text-[14px] text-slate-700">Sit the Hind Guru Scholarship Test (HGST) before admission and lock in your waiver.</p>
            </div>
            <Link href="/scholarship" className="btn-primary shrink-0">
              Register for HGST
            </Link>
          </div>
        </div>
      </section>

      {/* ================= RESULTS ================= */}
      <section id="results" className="section scroll-mt-40">
        <div className="container-page">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <H2>
              Our students&apos; <Mark>results</Mark>
            </H2>
            <Link href="/results" className="btn-secondary self-start md:self-auto">
              View all results
            </Link>
          </div>
          <div className="mt-8">
            <ResultsShowcase initialTab={cat.results} />
          </div>
        </div>
      </section>

      {/* ================= CAMPUS & HOSTEL ================= */}
      <section id="campus" className="section scroll-mt-40 bg-[#F8F8F8]">
        <div className="container-page">
          <H2>
            Where you&apos;ll <Mark>learn</Mark>
          </H2>
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {P26.campuses.map((c) => (
              <div key={c.label} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DDEBFF] text-[#2F6FE4]">
                  <MapPin className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div className="mt-4 text-[15px] font-semibold text-[#01202B]">{c.label}</div>
                <p className="mt-1 text-[14px] leading-relaxed text-slate-700">{c.address}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`The Hind Guru Academy, ${c.address}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 pt-5 text-[14px] font-medium text-[#1E7330] hover:underline"
                >
                  Get directions <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            ))}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE4EF] text-[#C02E6E]">
                <Building2 className="h-5 w-5" strokeWidth={1.8} />
              </span>
              <div className="mt-4 text-[15px] font-semibold text-[#01202B]">
                {P26.hostel.name} <span className="font-normal text-slate-500">· {P26.hostel.subtitle}</span>
              </div>
              <ul className="mt-2 space-y-1.5">
                {P26.hostel.facilities.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[14px] text-slate-700">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#2E9E44]" strokeWidth={2.5} /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faqs" className="section scroll-mt-40">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <H2 className="text-center">
            Frequently asked <Mark>questions</Mark>
          </H2>
          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((item, idx) => {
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
                    <ChevronDown className={`h-5 w-5 shrink-0 text-slate-500 transition ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-[14px] leading-relaxed text-slate-700">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= COUNSELLING ================= */}
      <section id="counselling" className="section scroll-mt-40 bg-[#F8F8F8]">
        <div className="container-page grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 lg:pt-2">
            <H2>
              Talk to our <Mark>experts</Mark>
            </H2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-700">
              Ask about fees, batch timings, hostel or your HGST scholarship. A counsellor will call you back — usually the same day.
            </p>
            <div className="mt-8 rounded-xl bg-white p-5">
              <div className="text-[13px] text-slate-500">Or call us directly</div>
              <a href={`tel:${PHONE}`} className="mt-1 flex items-center gap-2.5 text-xl font-semibold text-[#01202B] hover:text-[#1E7330]">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ECF8EE] text-[#2E9E44]">
                  <Phone className="h-4 w-4" />
                </span>
                {PHONE}
              </a>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-[0_2px_12px_rgba(1,32,43,0.06)] sm:p-8 lg:col-span-7">
            <CounsellingForm key={course.id} defaultGoal={cat.goal} />
          </div>
        </div>
      </section>

      {/* ================= RELATED ================= */}
      {related.length > 0 && (
        <section className="section">
          <div className="container-page">
            <H2>
              You may also <Mark>like</Mark>
            </H2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <CourseCard key={c.id} course={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ================= MOBILE STICKY BAR ================= */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex h-[68px] items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 shadow-[0_-4px_16px_rgba(1,32,43,0.06)] lg:hidden">
        <div className="min-w-0">
          <div className="truncate text-[12px] text-slate-500">{cat.label} · {course.durationLabel}</div>
          <div className="truncate text-[15px] font-semibold text-[#01202B]">
            {course.priceInr !== null ? formatInr(course.priceInr) : "Up to 100% scholarship"}
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <a href={`tel:${PHONE}`} aria-label={`Call ${PHONE}`} className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#1E7330]">
            <Phone className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setCheckoutOpen(true)}
            className="rounded-lg bg-[#2E9E44] px-5 text-[15px] font-medium text-white shadow-[0_3px_0_#1E7330]"
          >
            Enrol now
          </button>
        </div>
      </div>

      {/* ================= PREVIEW MODAL ================= */}
      {previewLesson && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4" onClick={() => setPreviewLesson(null)}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#01202B]">Free lesson preview</h3>
              <button type="button" aria-label="Close" onClick={() => setPreviewLesson(null)} className="rounded-full p-1.5 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 rounded-xl bg-[#F8F8F8] p-8 text-center">
              <PlayCircle className="mx-auto h-12 w-12 text-[#2E9E44]" strokeWidth={1.5} />
              <div className="mt-3 text-[15px] font-semibold text-[#01202B]">{previewLesson}</div>
              <p className="mt-2 text-[13px] text-slate-500">The recorded lesson opens for enrolled students and scholarship applicants.</p>
            </div>
            <button type="button" onClick={() => { setPreviewLesson(null); setCheckoutOpen(true); }} className="btn-primary mt-5 w-full">
              Enrol to unlock all lessons
            </button>
          </div>
        </div>
      )}

      {/* ================= ENROL MODAL ================= */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4" onClick={() => setCheckoutOpen(false)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-[#01202B]">Confirm enrolment</h3>
              <button type="button" aria-label="Close" onClick={() => setCheckoutOpen(false)} className="rounded-full p-1.5 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 rounded-xl bg-[#F8F8F8] p-4">
              <div className="text-[15px] font-semibold text-[#01202B]">{course.title}</div>
              <div className="mt-1 text-[13px] text-[#1E7330]">{course.scholarshipNote}</div>
              <div className="mt-3 flex items-start gap-2 text-[13px] text-slate-500">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#2E9E44]" /> Enrolment unlocks your student dashboard and live class schedule.
              </div>
            </div>
            {checkoutStatus && (
              <div className="mt-4 rounded-lg border border-[#BFE5C8] bg-[#ECF8EE] p-3 text-[13px] font-medium text-[#1E7330]">{checkoutStatus}</div>
            )}
            <button type="button" onClick={handleEnroll} className="btn-primary mt-5 w-full">
              Confirm &amp; continue
            </button>
            <a href="#counselling" onClick={() => setCheckoutOpen(false)} className="mt-3 block text-center text-[13px] font-medium text-[#1E7330] hover:underline">
              Not ready yet? Talk to a counsellor first
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
