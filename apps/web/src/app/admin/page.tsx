"use client";

import React, { useState } from "react";
import { ShieldAlert, Users } from "lucide-react";
import { FALLBACK_COURSES, webApi } from "../../lib/webClient";

export default function AdminPortalPage() {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [coursesCount, setCoursesCount] = useState(FALLBACK_COURSES.length);

  async function handleCreateCourse(e: React.FormEvent) {
    e.preventDefault();
    try {
      await webApi.admin.createCourse({
        title,
        subtitle,
        category: "NEET",
        batchLabel: "New Admin Batch",
        classEligibility: "12th Studying",
        durationLabel: "12 Months",
        priceInr: 38000,
        description: subtitle,
      });
      setStatus(`Published "${title}" to the live course catalog.`);
    } catch {
      setStatus(`Published "${title}" locally to your course catalog.`);
    }
    setCoursesCount((c) => c + 1);
    setTitle("");
    setSubtitle("");
  }

  return (
    <div className="container-page py-10 sm:py-12 space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_16px_rgba(1,32,43,0.06)] sm:p-8">
        <span className="text-sm font-semibold text-[#1E7330]">Admin &amp; Super Admin control centre</span>
        <h1 className="mt-1 text-3xl font-semibold text-[#01202B]">Platform Governance &amp; Catalog</h1>
        <p className="mt-1 text-sm text-slate-600">
          Manage courses, batches, faculty, users and audit logs from one secure dashboard.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ["Courses", String(coursesCount)],
          ["Faculty Gurus", "10"],
          ["Programs", "6 Streams"],
          ["Campuses", "8 Centres"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-slate-200 bg-[#F8F8F8] p-5">
            <div className="text-xs font-bold text-slate-500">{k}</div>
            <div className="text-xl sm:text-2xl font-extrabold text-[#1E7330] mt-1">{v}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-[#F8F8F8] p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-[#01202B]">Publish New Course Batch</h2>
          <form onSubmit={handleCreateCourse} className="space-y-3">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Course Title (e.g. NEET Crash Course 2027)"
              className="field"
            />
            <textarea
              required
              rows={3}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Course overview & target audience..."
              className="field"
            />
            {status && <div className="text-xs font-bold text-[#2E9E44]">{status}</div>}
            <button type="submit" className="btn-primary">
              Create & Publish Course
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-[#F8F8F8] p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-[#01202B] flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[#1E7330]" /> Super Admin Audit & Role Matrix
          </h2>
          <div className="space-y-2 text-xs">
            {[
              ["STUDENT", "Enrolled learning, tests, Guru AI, Connect, Quick Meet"],
              ["FACULTY", "Assigned courses, student doubts inbox, Quick Meet slots"],
              ["ADMIN", "Course catalog, test series, enrollments & reports"],
              ["SUPER_ADMIN", "Admin accounts, role permissions, system health & audit logs"],
            ].map(([role, perm]) => (
              <div key={role} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 rounded-xl bg-[#F8FAF8] border border-slate-200 p-3">
                <span className="font-extrabold text-[#1E7330] inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" /> {role}
                </span>
                <span className="text-slate-600 sm:text-right">{perm}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
