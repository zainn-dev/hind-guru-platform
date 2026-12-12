"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  BarChart3,
  CalendarCheck,
  CalendarDays,
  ChevronsLeft,
  ChevronsRight,
  HelpCircle,
  Image as ImageIcon,
  Megaphone,
  Menu,
  Presentation,
  School,
  CheckCircle2,
  CircleAlert,
  ClipboardList,
  GraduationCap,
  Inbox,
  KeyRound,
  LayoutDashboard,
  LogOut,
  ExternalLink,
  MessageSquare,
  PhoneCall,
  Settings as SettingsIcon,
  Sparkles,
  Star,
  Trophy,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "../BrandLogo";
import {
  LEAD_SOURCES,
  LEAD_SOURCE_LABEL,
  LEAD_STATUSES,
  LEAD_STATUS_LABEL,
  type ChatMessage,
  type HgstRegistration,
  type Lead,
  type Settings,
  type Student,
} from "../../lib/schemas";
import { fmtDateTime, useCollection } from "./api";
import { Empty, Loading } from "./ui";
import { LeadsTab, STATUS_TONE } from "./LeadsTab";
import { MessagesTab } from "./MessagesTab";
import { TeachersTab } from "./TeachersTab";
import { HgstTab } from "./HgstTab";
import { StudentsTab } from "./StudentsTab";
import { TestsTab } from "./TestsTab";
import { AttendanceTab } from "./AttendanceTab";
import { BlogTab, ResultsTab, ReviewsTab } from "./ContentTabs";
import { SettingsTab } from "./SettingsTab";
import { ReportsTab } from "./ReportsTab";
import { CoursesTab, FacultyTab, FaqTab, GalleryTab, SiteInfoTab } from "./SiteTabs";

export type SetupStatus = { database: boolean; google: boolean; analytics: boolean; pixel: boolean; webhook: boolean; email: boolean };

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, group: "Dashboard" },
  { id: "leads", label: "Leads", icon: Inbox, group: "Admissions" },
  { id: "messages", label: "Messages", icon: MessageSquare, group: "Admissions" },
  { id: "hgst", label: "HGST", icon: Trophy, group: "Admissions" },
  { id: "students", label: "Students", icon: Users, group: "Academics" },
  { id: "tests", label: "Tests & marks", icon: ClipboardList, group: "Academics" },
  { id: "attendance", label: "Attendance", icon: CalendarCheck, group: "Academics" },
  { id: "reports", label: "Student reports", icon: BarChart3, group: "Academics" },
  { id: "courses", label: "Courses", icon: School, group: "Website" },
  { id: "faculty", label: "Faculty", icon: Presentation, group: "Website" },
  { id: "gallery", label: "Gallery", icon: ImageIcon, group: "Website" },
  { id: "faqs", label: "FAQs", icon: HelpCircle, group: "Website" },
  { id: "siteinfo", label: "Contact & notice", icon: Megaphone, group: "Website" },
  { id: "results", label: "Results wall", icon: GraduationCap, group: "Website" },
  { id: "reviews", label: "Reviews", icon: Star, group: "Website" },
  { id: "blog", label: "Blog", icon: BookOpen, group: "Website" },
  { id: "teachers", label: "Teacher logins", icon: KeyRound, group: "System" },
  { id: "settings", label: "Settings", icon: SettingsIcon, group: "System" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const COLLAPSE_KEY = "hg-admin-sidebar-collapsed";

/** Threads whose latest message is from the student, i.e. still waiting for the academy's reply. */
function awaitingThreads(messages: ChatMessage[]) {
  const latest = new Map<string, ChatMessage>();
  for (const m of messages) {
    const cur = latest.get(m.threadId);
    if (!cur || m.createdAt > cur.createdAt) latest.set(m.threadId, m);
  }
  return [...latest.values()].filter((m) => m.from === "student").length;
}

async function logout() {
  await fetch("/api/admin/logout", { method: "POST" });
  window.location.reload();
}

export function AdminApp({ initialSettings, setup }: { initialSettings: Settings; setup: SetupStatus }) {
  const [tab, setTab] = useState<TabId>("overview");
  const [settings, setSettings] = useState(initialSettings);
  const [reportFor, setReportFor] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [tip, setTip] = useState<{ label: string; top: number } | null>(null);
  const clearReportFor = useCallback(() => setReportFor(null), []);

  const leads = useCollection<Lead>("leads");
  const messages = useCollection<ChatMessage>("messages");
  const newLeads = leads.items.filter((l) => l.status === "new").length;
  const awaiting = useMemo(() => awaitingThreads(messages.items), [messages.items]);
  const badges: Partial<Record<TabId, number>> = { leads: newLeads, messages: awaiting };

  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1");
    } catch {}
  }, []);
  const toggleCollapsed = () => {
    setTip(null);
    setCollapsed((c) => {
      try {
        localStorage.setItem(COLLAPSE_KEY, c ? "0" : "1");
      } catch {}
      return !c;
    });
  };

  // Mobile drawer: Escape closes it and the page behind does not scroll.
  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [drawer]);

  const go = (t: TabId) => {
    setTab(t);
    setDrawer(false);
    setTip(null);
    window.scrollTo({ top: 0 });
  };
  const openReport = (id: string) => {
    setReportFor(id);
    go("reports");
  };
  const current = TABS.find((t) => t.id === tab)!;
  const narrow = collapsed && !drawer; // icon-only rail (desktop only)

  const sidebar = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className={`flex h-[72px] shrink-0 items-center border-b border-white/10 ${narrow ? "lg:justify-center lg:px-0" : ""} px-5`}>
        {narrow ? (
          <span className="hidden h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#2E9E44] to-[#1E7330] text-[15px] font-bold text-white shadow-lg shadow-[#2E9E44]/30 lg:grid">
            HG
          </span>
        ) : null}
        <div className={`flex min-w-0 flex-1 items-center justify-between gap-2 ${narrow ? "lg:hidden" : ""}`}>
          <BrandLogo white size="sm" className="min-w-0" />
          <button
            type="button"
            onClick={() => setDrawer(false)}
            className="grid h-9 w-9 place-items-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Sections */}
      <nav aria-label="Admin sections" className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-3 py-4" onScroll={() => setTip(null)}>
        {TABS.map((t, i) => {
          const showGroup = i === 0 || TABS[i - 1].group !== t.group;
          const active = tab === t.id;
          const badge = badges[t.id] ?? 0;
          return (
            <React.Fragment key={t.id}>
              {showGroup &&
                (narrow ? (
                  i > 0 && <div className="mx-auto my-3 hidden h-px w-8 bg-white/10 lg:block" />
                ) : (
                  <div className={`px-3 pb-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-white/35 ${i > 0 ? "pt-5" : ""}`}>{t.group}</div>
                ))}
              <button
                type="button"
                onClick={() => go(t.id)}
                aria-current={active ? "page" : undefined}
                aria-label={narrow ? t.label : undefined}
                onMouseEnter={(e) => {
                  if (!narrow) return;
                  const r = e.currentTarget.getBoundingClientRect();
                  setTip({ label: t.label, top: r.top + r.height / 2 });
                }}
                onMouseLeave={() => setTip(null)}
                className={`group relative mb-0.5 flex w-full items-center gap-3 rounded-xl py-2.5 text-left text-[13.5px] font-medium transition-all duration-200 ${
                  narrow ? "lg:justify-center lg:px-0" : ""
                } px-3 ${
                  active
                    ? "bg-gradient-to-r from-[#2E9E44] to-[#1E7330] text-white shadow-lg shadow-[#2E9E44]/25"
                    : "text-white/65 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                {active && !narrow && <span className="absolute -left-3 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-[#FFD447]" />}
                <t.icon className={`h-[18px] w-[18px] shrink-0 ${active ? "text-white" : "text-white/55 group-hover:text-[#7FD48F]"}`} />
                <span className={`flex-1 truncate ${narrow ? "lg:hidden" : ""}`}>{t.label}</span>
                {badge > 0 &&
                  (narrow ? (
                    <span className="absolute right-2 top-1.5 hidden h-2 w-2 rounded-full bg-[#FFD447] ring-2 ring-[#01202B] lg:block" />
                  ) : (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${active ? "bg-white/25 text-white" : "bg-[#FFD447] text-[#01202B]"}`}
                    >
                      {badge > 99 ? "99+" : badge}
                    </span>
                  ))}
                {badge > 0 && narrow && <span className="lg:hidden rounded-full bg-[#FFD447] px-2 py-0.5 text-[11px] font-bold text-[#01202B]">{badge}</span>}
              </button>
            </React.Fragment>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="shrink-0 space-y-1 border-t border-white/10 p-3">
        <Link
          href="/"
          target="_blank"
          aria-label={narrow ? "View website" : undefined}
          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-white/65 transition hover:bg-white/[0.07] hover:text-white ${narrow ? "lg:justify-center lg:px-0" : ""}`}
        >
          <ExternalLink className="h-[18px] w-[18px] shrink-0" />
          <span className={narrow ? "lg:hidden" : ""}>View website</span>
        </Link>
        <button
          type="button"
          onClick={logout}
          aria-label={narrow ? "Log out" : undefined}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium text-rose-300/90 transition hover:bg-rose-500/10 hover:text-rose-200 ${narrow ? "lg:justify-center lg:px-0" : ""}`}
        >
          <LogOut className="h-[18px] w-[18px] shrink-0" />
          <span className={narrow ? "lg:hidden" : ""}>Log out</span>
        </button>
        <button
          type="button"
          onClick={toggleCollapsed}
          className={`hidden w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-[12.5px] font-semibold text-white/70 transition hover:bg-white/10 hover:text-white lg:flex ${
            narrow ? "justify-center px-0" : ""
          }`}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
        >
          {collapsed ? <ChevronsRight className="h-[18px] w-[18px]" /> : <ChevronsLeft className="h-[18px] w-[18px]" />}
          {!collapsed && <span>Collapse menu</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-[100dvh] bg-[#F3F6F4]">
      {/* Sidebar: fixed rail on desktop (collapsible), slide-in drawer on phones. */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[280px] overflow-hidden bg-[linear-gradient(180deg,#01202B_0%,#022a37_55%,#06321f_100%)] transition-[transform,width] duration-300 ease-out lg:translate-x-0 ${
          drawer ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        } ${collapsed ? "lg:w-[84px]" : "lg:w-[264px]"}`}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:18px_18px]"
        />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#2E9E44]/20 blur-3xl" />
        <div className="relative h-full">{sidebar}</div>
      </aside>
      {drawer && <div className="fixed inset-0 z-40 bg-[#01202B]/50 backdrop-blur-sm lg:hidden" onClick={() => setDrawer(false)} aria-hidden />}

      {/* Hover label for the icon-only rail */}
      {tip && collapsed && (
        <div
          role="tooltip"
          className="pointer-events-none fixed left-[92px] z-[60] hidden -translate-y-1/2 rounded-lg bg-[#01202B] px-3 py-1.5 text-[12.5px] font-semibold text-white shadow-xl lg:block"
          style={{ top: tip.top }}
        >
          <span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-[#01202B]" />
          {tip.label}
        </div>
      )}

      <div className={`transition-[padding] duration-300 ease-out ${collapsed ? "lg:pl-[84px]" : "lg:pl-[264px]"}`}>
        {/* Top bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
          <div className="flex h-[72px] items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-[#01202B] hover:bg-slate-50 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#2E9E44]">{current.group}</p>
              <h1 className="truncate text-[19px] font-semibold leading-tight text-[#01202B] sm:text-[21px]">{current.label}</h1>
            </div>
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] font-medium text-slate-600 md:flex">
              <CalendarDays className="h-4 w-4 text-[#2E9E44]" />
              <TodayLabel />
            </div>
            <Link
              href="/"
              target="_blank"
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] font-semibold text-slate-700 hover:border-[#2E9E44] hover:text-[#1E7330] sm:inline-flex"
            >
              <ExternalLink className="h-4 w-4" /> Website
            </Link>
            <div className="flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-1 sm:pr-3">
              <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#01202B] to-[#0B3D2A] text-[14px] font-bold text-[#FFD447]">
                A
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-[#2E9E44] ring-2 ring-white" />
              </span>
              <div className="hidden leading-tight sm:block">
                <div className="text-[13px] font-semibold text-[#01202B]">Admin</div>
                <div className="text-[11.5px] text-slate-500">Hind Guru Academy</div>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {!setup.database && (
            <div role="alert" className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-[13.5px] text-rose-800">
              <b>Database not connected.</b> Nothing can be saved yet. In Vercel → Storage, add a free Neon Postgres database to this project (it sets
              DATABASE_URL), then redeploy.
            </div>
          )}

          {tab === "overview" && <Overview settings={settings} setup={setup} go={go} leads={leads} awaiting={awaiting} messagesLoading={messages.loading} />}
          {tab === "leads" && <LeadsTab />}
          {tab === "messages" && <MessagesTab />}
          {tab === "hgst" && <HgstTab />}
          {tab === "students" && <StudentsTab batches={settings.batches} onReport={openReport} />}
          {tab === "tests" && <TestsTab batches={settings.batches} />}
          {tab === "attendance" && <AttendanceTab batches={settings.batches} />}
          {tab === "reports" && <ReportsTab batches={settings.batches} focusStudent={reportFor} onFocusHandled={clearReportFor} />}
          {tab === "courses" && <CoursesTab />}
          {tab === "faculty" && <FacultyTab />}
          {tab === "gallery" && <GalleryTab />}
          {tab === "faqs" && <FaqTab />}
          {tab === "siteinfo" && <SiteInfoTab />}
          {tab === "results" && <ResultsTab />}
          {tab === "reviews" && <ReviewsTab googleConnected={setup.google} />}
          {tab === "blog" && <BlogTab />}
          {tab === "teachers" && <TeachersTab emailOn={setup.email} />}
          {tab === "settings" && <SettingsTab settings={settings} onSaved={setSettings} />}
        </div>
      </div>
    </div>
  );
}

/** Rendered after mount so the server and browser never disagree on the date. */
function TodayLabel() {
  const [label, setLabel] = useState("");
  useEffect(() => {
    setLabel(new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }));
  }, []);
  return <span className="min-w-[110px]">{label || " "}</span>;
}

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

const SOURCE_BAR: Record<(typeof LEAD_SOURCES)[number], string> = {
  contact: "bg-[#2E9E44]",
  "study-material": "bg-[#0EA5E9]",
  enrollment: "bg-[#F5B301]",
};

function Card({ title, sub, action, children, className = "" }: { title: string; sub?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(1,32,43,0.04),0_8px_24px_-12px_rgba(1,32,43,0.08)] sm:p-6 ${className}`}>
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[16.5px] font-semibold text-[#01202B]">{title}</h2>
          {sub && <p className="mt-0.5 text-[12.5px] text-slate-500">{sub}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function Overview({
  settings,
  setup,
  go,
  leads,
  awaiting,
  messagesLoading,
}: {
  settings: Settings;
  setup: SetupStatus;
  go: (t: TabId) => void;
  leads: { items: Lead[]; loading: boolean };
  awaiting: number;
  messagesLoading: boolean;
}) {
  const hgst = useCollection<HgstRegistration>("hgst");
  const students = useCollection<Student>("students");
  const [hello, setHello] = useState("Welcome back");
  useEffect(() => setHello(greeting()), []);

  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();
  const newLeads = leads.items.filter((l) => l.status === "new").length;
  const weekLeads = leads.items.filter((l) => l.createdAt >= weekAgo).length;

  // Leads per day for the last 14 days (local dates).
  const days = useMemo(() => {
    const out: { key: string; label: string; short: string; count: number }[] = [];
    const today = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      out.push({
        key: dayKey(d),
        label: d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }),
        short: d.toLocaleDateString("en-IN", { day: "numeric" }),
        count: 0,
      });
    }
    const idx = new Map(out.map((d, i) => [d.key, i]));
    for (const l of leads.items) {
      const i = idx.get(dayKey(new Date(l.createdAt)));
      if (i !== undefined) out[i].count++;
    }
    return out;
  }, [leads.items]);
  const maxDay = Math.max(1, ...days.map((d) => d.count));
  const total14 = days.reduce((s, d) => s + d.count, 0);

  const bySource = LEAD_SOURCES.map((s) => ({ s, n: leads.items.filter((l) => (l.source ?? "contact") === s).length }));
  const maxSource = Math.max(1, ...bySource.map((x) => x.n));

  const checklist: Array<[boolean, string, string]> = [
    [setup.database, "Database connected", "DATABASE_URL"],
    [Boolean(settings.hgstExamDate), "HGST exam date set", "Settings — turns on the countdown"],
    [settings.batches.length > 0, "Batches added", "Settings"],
    [setup.analytics, "Google Analytics", "NEXT_PUBLIC_GA_ID"],
    [setup.pixel, "Meta Pixel", "NEXT_PUBLIC_META_PIXEL_ID"],
    [setup.google, "Google reviews", "GOOGLE_PLACES_API_KEY + GOOGLE_PLACE_ID"],
    [setup.email, "Email alerts for Guru Connect", "SMTP_USER + SMTP_PASS (Gmail App Password)"],
    [setup.webhook, "Copy leads to Google Sheet (optional)", "LEAD_WEBHOOK_URL"],
  ];
  const done = checklist.filter(([d]) => d).length;
  const pct = Math.round((done / checklist.length) * 100);

  const tiles = [
    {
      label: "New leads to call",
      value: newLeads,
      hint: `${weekLeads} new this week`,
      icon: PhoneCall,
      tone: "from-amber-400 to-orange-500",
      ring: "bg-amber-50",
      tab: "leads" as const,
      loading: leads.loading,
    },
    {
      label: "Chats awaiting reply",
      value: awaiting,
      hint: "Guru Connect",
      icon: MessageSquare,
      tone: "from-sky-400 to-blue-600",
      ring: "bg-sky-50",
      tab: "messages" as const,
      loading: messagesLoading,
    },
    {
      label: "HGST registrations",
      value: hgst.items.length,
      hint: "Talent search test",
      icon: Trophy,
      tone: "from-violet-400 to-purple-600",
      ring: "bg-violet-50",
      tab: "hgst" as const,
      loading: hgst.loading,
    },
    {
      label: "Active students",
      value: students.items.filter((s) => s.active).length,
      hint: `${settings.batches.length} batch${settings.batches.length === 1 ? "" : "es"}`,
      icon: Users,
      tone: "from-[#2E9E44] to-[#1E7330]",
      ring: "bg-[#ECF8EE]",
      tab: "students" as const,
      loading: students.loading,
    },
  ];

  const quick: Array<{ label: string; icon: React.ComponentType<{ className?: string }>; tab: TabId }> = [
    { label: "Call new leads", icon: PhoneCall, tab: "leads" },
    { label: "Reply to chats", icon: MessageSquare, tab: "messages" },
    { label: "Mark attendance", icon: CalendarCheck, tab: "attendance" },
    { label: "Add test marks", icon: ClipboardList, tab: "tests" },
  ];

  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#2E9E44_0%,#1E7330_45%,#01202B_100%)] p-6 text-white shadow-[0_20px_50px_-20px_rgba(30,115,48,0.55)] sm:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:20px_20px]"
        />
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#FFD447]/20 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-[#FFD447]" /> Admin dashboard
            </span>
            <h2 className="mt-3 text-[26px] font-semibold leading-tight sm:text-[32px]">
              {hello}, <span className="text-[#FFD447]">Admin</span>
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-white/80">
              {leads.loading
                ? "Loading today's numbers…"
                : newLeads > 0 || awaiting > 0
                  ? `You have ${newLeads} new lead${newLeads === 1 ? "" : "s"} to call and ${awaiting} chat${awaiting === 1 ? "" : "s"} waiting for a reply.`
                  : "All caught up — no new leads or chats waiting right now."}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {quick.map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => go(q.tab)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-[12.5px] font-semibold backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:text-[#1E7330]"
              >
                <q.icon className="h-4 w-4 shrink-0" /> {q.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stat tiles */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {tiles.map((t) => (
          <button
            key={t.label}
            type="button"
            onClick={() => go(t.tab)}
            className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4 text-left shadow-[0_1px_2px_rgba(1,32,43,0.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(1,32,43,0.25)] sm:p-5"
          >
            <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full ${t.ring} transition-transform duration-300 group-hover:scale-125`} aria-hidden />
            <div className="relative flex items-start justify-between gap-2">
              <span className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${t.tone} text-white shadow-md`}>
                <t.icon className="h-5 w-5" />
              </span>
              <ArrowRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-[#2E9E44]" />
            </div>
            <div className="relative mt-4 text-[30px] font-semibold leading-none text-[#01202B] sm:text-[34px]">{t.loading ? "…" : t.value}</div>
            <div className="relative mt-2 text-[13px] font-semibold text-slate-700">{t.label}</div>
            <div className="relative mt-0.5 text-[12px] text-slate-500">{t.hint}</div>
          </button>
        ))}
      </div>

      {/* Chart + sources */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Card
          title="Leads — last 14 days"
          sub={leads.loading ? "Loading…" : `${total14} lead${total14 === 1 ? "" : "s"} in 14 days · ${weekLeads} in the last 7`}
          action={
            <button type="button" onClick={() => go("leads")} className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1E7330] hover:underline">
              All leads <ArrowRight className="h-3.5 w-3.5" />
            </button>
          }
        >
          {leads.loading ? (
            <Loading />
          ) : (
            <div>
              <div className="relative flex h-48 items-end gap-1.5 border-b border-slate-200 sm:gap-2.5">
                {[0.5, 1].map((f) => (
                  <div key={f} aria-hidden className="pointer-events-none absolute inset-x-0 border-t border-dashed border-slate-100" style={{ bottom: `${f * 100}%` }} />
                ))}
                {days.map((d, i) => {
                  const h = d.count ? Math.max(6, (d.count / maxDay) * 100) : 0;
                  const isToday = i === days.length - 1;
                  return (
                    <div key={d.key} className="group relative flex h-full flex-1 items-end justify-center">
                      <div
                        className={`w-full max-w-[28px] rounded-t-[4px] transition-all duration-500 ${isToday ? "bg-[#FFC21A]" : "bg-[#2E9E44]"} group-hover:opacity-80`}
                        style={{ height: d.count ? `${h}%` : "2px", opacity: d.count ? undefined : 0.25 }}
                      />
                      <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#01202B] px-2.5 py-1.5 text-[11.5px] text-white opacity-0 shadow-lg transition group-hover:opacity-100">
                        <b>{d.count}</b> lead{d.count === 1 ? "" : "s"} · {d.label}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 flex gap-1.5 sm:gap-2.5">
                {days.map((d, i) => (
                  <div key={d.key} className={`flex-1 text-center text-[10.5px] ${i === days.length - 1 ? "font-bold text-[#01202B]" : "text-slate-400"}`}>
                    {i === days.length - 1 ? "Today" : i % 2 === 1 ? d.short : ""}
                  </div>
                ))}
              </div>
              {total14 === 0 && <p className="mt-3 text-center text-[12.5px] text-slate-500">No leads in the last 14 days yet.</p>}
            </div>
          )}
        </Card>

        <Card title="Where leads come from" sub="All time, by source">
          {leads.loading ? (
            <Loading />
          ) : (
            <div className="space-y-4">
              {bySource.map(({ s, n }) => (
                <div key={s}>
                  <div className="mb-1.5 flex items-center justify-between text-[13px]">
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span className={`h-2.5 w-2.5 rounded-full ${SOURCE_BAR[s]}`} /> {LEAD_SOURCE_LABEL[s]}
                    </span>
                    <b className="text-[#01202B]">{n}</b>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${SOURCE_BAR[s]} transition-all duration-700`} style={{ width: `${(n / maxSource) * 100}%`, opacity: n ? 1 : 0 }} />
                  </div>
                </div>
              ))}
              <div className="border-t border-slate-100 pt-4">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">Pipeline</p>
                <div className="flex flex-wrap gap-1.5 text-[12px]">
                  {LEAD_STATUSES.map((s) => (
                    <span key={s} className={`rounded-lg border px-2 py-1 ${STATUS_TONE[s]}`}>
                      {LEAD_STATUS_LABEL[s]} <b>{leads.items.filter((l) => l.status === s).length}</b>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Latest + checklist */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Card
          title="Latest enquiries"
          sub="Newest first"
          action={
            <button type="button" onClick={() => go("leads")} className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1E7330] hover:underline">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </button>
          }
        >
          {leads.loading ? (
            <Loading />
          ) : !leads.items.length ? (
            <Empty>No enquiries yet. They will appear here as soon as a student fills a form.</Empty>
          ) : (
            <ul className="-mx-2 space-y-1">
              {[...leads.items]
                .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
                .slice(0, 6)
                .map((l) => (
                  <li key={l.id} className="flex items-center gap-3 rounded-2xl px-2 py-2.5 transition hover:bg-slate-50">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#ECF8EE] to-[#D5F0DB] text-[13px] font-bold text-[#1E7330]">
                      {(l.firstName?.[0] ?? "?").toUpperCase()}
                      {(l.lastName?.[0] ?? "").toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[14px] font-semibold text-[#01202B]">
                        {l.firstName} {l.lastName} <span className="font-normal text-slate-500">· {l.mobile}</span>
                      </div>
                      <div className="truncate text-[12px] text-slate-500">
                        {fmtDateTime(l.createdAt)} · {LEAD_SOURCE_LABEL[l.source ?? "contact"]}
                        {l.courseInterest ? ` · ${l.courseInterest}` : ""}
                      </div>
                    </div>
                    <span className={`shrink-0 rounded-lg border px-2 py-0.5 text-[11.5px] font-semibold ${STATUS_TONE[l.status]}`}>{LEAD_STATUS_LABEL[l.status]}</span>
                  </li>
                ))}
            </ul>
          )}
        </Card>

        <Card title="Setup checklist" sub={`${done} of ${checklist.length} done`}>
          <div className="mb-5 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-gradient-to-r from-[#2E9E44] to-[#7FD48F] transition-all duration-700" style={{ width: `${pct}%` }} />
          </div>
          <ul className="space-y-3">
            {checklist.map(([ok, label, hint]) => (
              <li key={label} className="flex items-start gap-3">
                {ok ? (
                  <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#2E9E44]" aria-label="Done" />
                ) : (
                  <CircleAlert className="mt-0.5 h-[18px] w-[18px] shrink-0 text-amber-500" aria-label="Pending" />
                )}
                <div className="min-w-0">
                  <div className={`text-[13px] font-medium ${ok ? "text-slate-500 line-through decoration-slate-300" : "text-[#01202B]"}`}>{label}</div>
                  <div className="break-words text-[11.5px] text-slate-400">{hint}</div>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
