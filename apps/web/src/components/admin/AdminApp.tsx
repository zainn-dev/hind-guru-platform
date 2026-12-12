"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  BookOpen,
  BarChart3,
  CalendarCheck,
  HelpCircle,
  Image as ImageIcon,
  Megaphone,
  Presentation,
  School,
  CheckCircle2,
  CircleAlert,
  ClipboardList,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  LogOut,
  ExternalLink,
  MessageSquare,
  Settings as SettingsIcon,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "../BrandLogo";
import { LEAD_STATUSES, LEAD_STATUS_LABEL, type HgstRegistration, type Lead, type Settings, type Student } from "../../lib/schemas";
import { fmtDateTime, useCollection } from "./api";
import { Empty, Loading, Panel } from "./ui";
import { LeadsTab, STATUS_TONE } from "./LeadsTab";
import { MessagesTab } from "./MessagesTab";
import { HgstTab } from "./HgstTab";
import { StudentsTab } from "./StudentsTab";
import { TestsTab } from "./TestsTab";
import { AttendanceTab } from "./AttendanceTab";
import { BlogTab, ResultsTab, ReviewsTab } from "./ContentTabs";
import { SettingsTab } from "./SettingsTab";
import { ReportsTab } from "./ReportsTab";
import { CoursesTab, FacultyTab, FaqTab, GalleryTab, SiteInfoTab } from "./SiteTabs";

export type SetupStatus = { database: boolean; google: boolean; analytics: boolean; pixel: boolean; webhook: boolean };

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "leads", label: "Leads", icon: Inbox },
  { id: "messages", label: "Messages", icon: MessageSquare },
  { id: "hgst", label: "HGST", icon: Trophy },
  { id: "students", label: "Students", icon: Users },
  { id: "tests", label: "Tests & marks", icon: ClipboardList },
  { id: "attendance", label: "Attendance", icon: CalendarCheck },
  { id: "reports", label: "Student reports", icon: BarChart3 },
  { id: "courses", label: "Courses", icon: School, group: "Website" },
  { id: "faculty", label: "Faculty", icon: Presentation },
  { id: "gallery", label: "Gallery", icon: ImageIcon },
  { id: "faqs", label: "FAQs", icon: HelpCircle },
  { id: "siteinfo", label: "Contact & notice", icon: Megaphone },
  { id: "results", label: "Results wall", icon: GraduationCap },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "blog", label: "Blog", icon: BookOpen },
  { id: "settings", label: "Settings", icon: SettingsIcon },
] as const;
type TabId = (typeof TABS)[number]["id"];

export function AdminApp({ initialSettings, setup }: { initialSettings: Settings; setup: SetupStatus }) {
  const [tab, setTab] = useState<TabId>("overview");
  const [settings, setSettings] = useState(initialSettings);
  const [reportFor, setReportFor] = useState<string | null>(null);
  const clearReportFor = useCallback(() => setReportFor(null), []);
  // On phones the tab list scrolls sideways: keep the current tab in view.
  useEffect(() => {
    document.querySelector('nav[aria-label="Admin sections"] [aria-current="page"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [tab]);
  const openReport = (id: string) => {
    setReportFor(id);
    setTab("reports");
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4F7F5]">
      {/* Admin's own top bar (the public site header is hidden in /admin). */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <BrandLogo size="sm" />
            <span className="hidden rounded-full bg-[#01202B] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#FFD447] sm:inline">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-slate-600 hover:bg-slate-100 sm:inline-flex"
            >
              <ExternalLink className="h-4 w-4" /> View website
            </Link>
            <button
              type="button"
              onClick={async () => {
                await fetch("/api/admin/logout", { method: "POST" });
                window.location.reload();
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[13px] font-semibold text-[#01202B] hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4" /> Log out
            </button>
          </div>
        </div>
      </header>
      <div className="container-page py-6 sm:py-8">
        <div className="mb-5">
          <p className="text-sm font-semibold text-[#1E7330]">Admin dashboard</p>
          <h1 className="text-2xl font-semibold text-[#01202B]">The Hind Guru Academy</h1>
        </div>

        {!setup.database && (
          <div role="alert" className="mb-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-[13.5px] text-rose-800">
            <b>Database not connected.</b> Nothing can be saved yet. In Vercel → Storage, add a free Neon Postgres database to this project (it sets
            DATABASE_URL), then redeploy.
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[210px_minmax(0,1fr)]">
          <nav aria-label="Admin sections" className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0">
            {TABS.map((t) => (
              <React.Fragment key={t.id}>
              {"group" in t && <div className="hidden px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500 lg:block">{t.group}</div>}
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                aria-current={tab === t.id ? "page" : undefined}
                className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13.5px] font-medium transition ${
                  tab === t.id ? "bg-[#1E7330] text-white" : "text-slate-700 hover:bg-white"
                }`}
              >
                <t.icon className="h-4 w-4" /> {t.label}
              </button>
              </React.Fragment>
            ))}
          </nav>

          <div className="min-w-0">
            {tab === "overview" && <Overview settings={settings} setup={setup} go={setTab} />}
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
            {tab === "settings" && <SettingsTab settings={settings} onSaved={setSettings} />}
          </div>
        </div>
      </div>
    </div>
  );
}

function Overview({ settings, setup, go }: { settings: Settings; setup: SetupStatus; go: (t: TabId) => void }) {
  const leads = useCollection<Lead>("leads");
  const hgst = useCollection<HgstRegistration>("hgst");
  const students = useCollection<Student>("students");
  const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();

  const tiles = [
    { label: "New leads to call", value: leads.items.filter((l) => l.status === "new").length, tab: "leads" as const },
    { label: "Leads in last 7 days", value: leads.items.filter((l) => l.createdAt >= weekAgo).length, tab: "leads" as const },
    { label: "HGST registrations", value: hgst.items.length, tab: "hgst" as const },
    { label: "Active students", value: students.items.filter((s) => s.active).length, tab: "reports" as const },
  ];

  const checklist: Array<[boolean, string]> = [
    [setup.database, "Database connected (DATABASE_URL)"],
    [Boolean(settings.hgstExamDate), "HGST exam date set (Settings) — turns on the countdown"],
    [settings.batches.length > 0, "Batches added (Settings)"],
    [setup.analytics, "Google Analytics (NEXT_PUBLIC_GA_ID)"],
    [setup.pixel, "Meta Pixel (NEXT_PUBLIC_META_PIXEL_ID)"],
    [setup.google, "Google reviews (GOOGLE_PLACES_API_KEY + GOOGLE_PLACE_ID)"],
    [setup.webhook, "Optional: copy leads to Google Sheet (LEAD_WEBHOOK_URL)"],
  ];
  const loading = leads.loading || hgst.loading || students.loading;

  return (
    <div className="space-y-5">
      <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {tiles.map((t) => (
          <button key={t.label} type="button" onClick={() => go(t.tab)} className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-[#2E9E44]">
            <dt className="text-[13px] text-slate-600">{t.label}</dt>
            <dd className="mt-1 text-[28px] font-semibold text-[#01202B]">{loading ? "…" : t.value}</dd>
          </button>
        ))}
      </dl>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <Panel title="Latest enquiries">
          {leads.loading ? (
            <Loading />
          ) : !leads.items.length ? (
            <Empty>No enquiries yet.</Empty>
          ) : (
            <ul className="divide-y divide-slate-100">
              {leads.items.slice(0, 6).map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-medium text-[#01202B]">
                      {l.firstName} {l.lastName} <span className="font-normal text-slate-500">· {l.mobile}</span>
                    </div>
                    <div className="truncate text-[12.5px] text-slate-500">
                      {fmtDateTime(l.createdAt)} · {l.courseInterest || l.message}
                    </div>
                  </div>
                  <span className={`shrink-0 rounded-md border px-2 py-0.5 text-[12px] font-medium ${STATUS_TONE[l.status]}`}>{LEAD_STATUS_LABEL[l.status]}</span>
                </li>
              ))}
            </ul>
          )}
          {leads.items.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-[12.5px]">
              {LEAD_STATUSES.map((s) => (
                <span key={s} className={`rounded-md border px-2 py-1 ${STATUS_TONE[s]}`}>
                  {LEAD_STATUS_LABEL[s]}: <b>{leads.items.filter((l) => l.status === s).length}</b>
                </span>
              ))}
            </div>
          )}
        </Panel>

        <Panel title="Setup checklist">
          <ul className="space-y-2.5 text-[13px]">
            {checklist.map(([done, label]) => (
              <li key={label} className="flex items-start gap-2">
                {done ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E9E44]" aria-label="Done" />
                ) : (
                  <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-label="Pending" />
                )}
                <span className={done ? "text-slate-600" : "text-[#01202B]"}>{label}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
