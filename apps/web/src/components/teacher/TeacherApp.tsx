"use client";

import React from "react";
import Link from "next/link";
import { BellOff, BellRing, ExternalLink, LogOut } from "lucide-react";
import { BrandLogo } from "../BrandLogo";
import { MessagesTab } from "../admin/MessagesTab";

type TeacherInfo = { id: string; name: string; email: string; facultyId: string; notify: boolean };
type FacultyInfo = { name: string; subject?: string; imageUrl?: string; availability?: string } | null;

/** /teacher after login: the teacher's own Guru Connect inbox. */
export function TeacherApp({ teacher, faculty, emailOn }: { teacher: TeacherInfo; faculty: FacultyInfo; emailOn: boolean }) {
  const alerts = teacher.notify && emailOn;
  return (
    <div className="min-h-[100dvh] bg-[#F3F6F4]">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <BrandLogo size="sm" />
            <span className="hidden rounded-full bg-[#01202B] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[#FFD447] sm:inline">Teacher</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/guru-connect"
              target="_blank"
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] font-semibold text-slate-700 hover:border-[#2E9E44] hover:text-[#1E7330] sm:inline-flex"
            >
              <ExternalLink className="h-4 w-4" /> Guru Connect
            </Link>
            <button
              type="button"
              onClick={async () => {
                await fetch("/api/teacher/logout", { method: "POST" });
                window.location.reload();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[12.5px] font-semibold text-[#01202B] hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4" /> Log out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-6 lg:py-8">
        <section className="relative overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#2E9E44_0%,#1E7330_45%,#01202B_100%)] p-5 text-white shadow-[0_20px_50px_-20px_rgba(30,115,48,0.55)] sm:p-7">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_1px_1px,#fff_1px,transparent_0)] [background-size:20px_20px]"
          />
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#FFD447]/20 blur-3xl" />
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
            {faculty?.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={faculty.imageUrl} alt="" className="h-16 w-16 shrink-0 rounded-2xl border-2 border-white/40 bg-white object-cover object-top sm:h-20 sm:w-20" />
            ) : (
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/15 text-2xl font-bold sm:h-20 sm:w-20">{teacher.name[0]}</span>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#FFD447]">Guru Connect inbox</p>
              <h1 className="mt-1 truncate text-[24px] font-semibold leading-tight sm:text-[28px]">Hello, {teacher.name}</h1>
              <p className="mt-1 text-[13.5px] text-white/80">
                {faculty?.subject ? `${faculty.subject} · ` : ""}Students who message you on Guru Connect appear below. Reply here — they see it on the website.
              </p>
            </div>
            <span
              className={`inline-flex shrink-0 items-center gap-2 self-start rounded-xl border px-3 py-2 text-[12.5px] font-semibold sm:self-center ${
                alerts ? "border-white/25 bg-white/10" : "border-amber-200/50 bg-amber-400/15 text-amber-100"
              }`}
            >
              {alerts ? <BellRing className="h-4 w-4 text-[#FFD447]" /> : <BellOff className="h-4 w-4" />}
              {alerts ? `Email alerts → ${teacher.email}` : "Email alerts off"}
            </span>
          </div>
        </section>

        <MessagesTab mode="teacher" />
      </div>
    </div>
  );
}
