"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, BookOpen, Calendar, CheckCircle2, Flame, PlayCircle, Sparkles } from "lucide-react";
import { FALLBACK_COURSES, FALLBACK_LIVE_CLASSES, getSavedSession, type StoredSession } from "../../lib/webClient";

const TABS = ["Overview", "My Courses", "Live & Recorded", "Tests & Results", "Notifications", "Orders"] as const;

export default function StudentDashboardPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Overview");
  const [session, setSession] = useState<StoredSession | null>(null);
  const [completedLessons, setCompletedLessons] = useState<string[]>(["les-neet-1"]);

  useEffect(() => {
    setSession(getSavedSession());
  }, []);

  const toggleLesson = (id: string) => {
    setCompletedLessons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Sidebar */}
      <aside className="lg:col-span-3 glass-card rounded-3xl p-5 space-y-4 h-fit">
        <div className="rounded-2xl bg-[#363C7A] text-white p-4 space-y-1">
          <div className="text-[11px] font-bold text-[#FFD447]">STUDENT DASHBOARD</div>
          <div className="font-extrabold text-base truncate">{session?.user.name || "Demo Scholar"}</div>
          <div className="text-xs text-white/75">{session?.user.email || "student@hindguru.demo"}</div>
        </div>

        <nav className="space-y-1">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                tab === t ? "bg-[#363C7A] text-white" : "text-slate-700 hover:bg-[#363C7A]/10"
              }`}
            >
              {t}
            </button>
          ))}
        </nav>

        <div className="pt-3 border-t border-slate-200 space-y-2 text-xs font-bold">
          <Link href="/guru-ai" className="block rounded-xl bg-[#EAF5FF] px-3 py-2 text-[#363C7A]">
            ✨ Open Guru AI
          </Link>
          <Link href="/guru-connect" className="block rounded-xl bg-[#EAF5FF] px-3 py-2 text-[#363C7A]">
            💬 Guru Connect Inbox
          </Link>
          <Link href="/guru-quick-meet" className="block rounded-xl bg-[#FFD447]/35 px-3 py-2 text-[#363C7A]">
            📹 Book Quick Meet
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:col-span-9 space-y-6">
        {tab === "Overview" && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card rounded-3xl p-5 flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-[#363C7A] text-[#FFD447] flex items-center justify-center">
                  <Flame className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-[#363C7A]">12 Days</div>
                  <div className="text-xs text-slate-500 font-semibold">Learning Streak (Demo)</div>
                </div>
              </div>
              <div className="glass-card rounded-3xl p-5 flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-[#363C7A] text-[#FFD447] flex items-center justify-center">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-[#363C7A]">{completedLessons.length}/4</div>
                  <div className="text-xs text-slate-500 font-semibold">Module Lessons Done</div>
                </div>
              </div>
              <div className="glass-card rounded-3xl p-5 flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-[#363C7A] text-[#FFD447] flex items-center justify-center">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-[#363C7A]">88%</div>
                  <div className="text-xs text-slate-500 font-semibold">Demo Mock Accuracy</div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 space-y-4">
              <h2 className="text-lg font-extrabold text-[#101828]">Continue Learning</h2>
              <div className="rounded-2xl bg-[#363C7A] text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-[#FFD447]">NEET-UG ONE YEAR PROGRAM</div>
                  <div className="text-lg font-extrabold">Breathing, Exchange of Gases & Cardiac Cycle</div>
                  <div className="text-xs text-white/75 mt-1">Mr. Danish Kalim • 54 mins</div>
                </div>
                <button
                  type="button"
                  onClick={() => setTab("Live & Recorded")}
                  className="shrink-0 rounded-xl bg-[#FFD447] px-5 py-2.5 text-xs font-extrabold text-[#363C7A]"
                >
                  Resume Lesson
                </button>
              </div>
            </div>
          </>
        )}

        {(tab === "My Courses" || tab === "Live & Recorded") && (
          <div className="glass-card rounded-3xl p-6 space-y-5">
            <h2 className="text-xl font-extrabold text-[#101828]">Enrolled Course & Lesson Player (Demo)</h2>
            {FALLBACK_COURSES[0]!.modules.map((m) => (
              <div key={m.id} className="space-y-2.5">
                <div className="font-bold text-sm text-[#363C7A]">{m.title}</div>
                {m.lessons.map((l) => {
                  const done = completedLessons.includes(l.id);
                  return (
                    <div key={l.id} className="flex items-center justify-between rounded-2xl bg-white p-4 border border-slate-100">
                      <div className="flex items-center gap-3">
                        <PlayCircle className="h-5 w-5 text-[#363C7A]" />
                        <div>
                          <div className="font-bold text-sm text-[#101828]">{l.title}</div>
                          <div className="text-xs text-slate-500">{l.durationMinutes} mins • Demo Video Player</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleLesson(l.id)}
                        className={`inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-bold ${
                          done ? "bg-emerald-100 text-emerald-800" : "bg-[#363C7A] text-white"
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {done ? "Completed" : "Mark Complete"}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}

            <div className="pt-4 border-t border-slate-200 space-y-2">
              <h3 className="font-bold text-sm text-[#363C7A]">Today’s Live Schedule</h3>
              {FALLBACK_LIVE_CLASSES.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-xl bg-[#EAF5FF] p-3 text-xs">
                  <span className="font-bold">{c.title}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#363C7A]">
                    <Calendar className="h-3.5 w-3.5" /> {c.startsAt}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "Tests & Results" && (
          <div className="glass-card rounded-3xl p-6 space-y-4">
            <h2 className="text-xl font-extrabold text-[#101828]">Pending Tests & Results</h2>
            <p className="text-sm text-slate-600">Launch a timed NTA-pattern exam in the Hind Guru Exam Engine.</p>
            <Link href="/test-series" className="inline-block rounded-xl bg-[#363C7A] px-5 py-2.5 text-xs font-bold text-white">
              Go to Test Series Engine
            </Link>
          </div>
        )}

        {tab === "Notifications" && (
          <div className="glass-card rounded-3xl p-6 space-y-3">
            <h2 className="text-xl font-extrabold text-[#101828] flex items-center gap-2">
              <Bell className="h-5 w-5 text-[#363C7A]" /> Notifications (Demo)
            </h2>
            <div className="rounded-2xl bg-white p-4 text-sm">
              <strong>Live Class Starting Soon:</strong> Mr. Danish Kalim — Human Reproduction (Today 5:30 PM IST)
            </div>
            <div className="rounded-2xl bg-white p-4 text-sm">
              <strong>Guru Connect Reply:</strong> Mr. Razi Akhtar answered your Organic Chemistry doubt.
            </div>
          </div>
        )}

        {tab === "Orders" && (
          <div className="glass-card rounded-3xl p-6 space-y-3">
            <h2 className="text-xl font-extrabold text-[#101828]">Orders & Sandbox Receipts</h2>
            <div className="rounded-2xl bg-white p-4 flex items-center justify-between text-sm">
              <div>
                <div className="font-bold">NEET-UG One Year Classroom & Digital Program</div>
                <div className="text-xs text-slate-500">Receipt: HGA-RCPT-2026-0001 • Demo Sandbox</div>
              </div>
              <span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 text-xs font-bold">PAID</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
