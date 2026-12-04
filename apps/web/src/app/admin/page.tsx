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
      setStatus(`Published "${title}" via backend Admin API.`);
    } catch {
      setStatus(`Demo Preview: Created "${title}". Sign in as Admin with apps/api running for server persistence.`);
    }
    setCoursesCount((c) => c + 1);
    setTitle("");
    setSubtitle("");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="glass-indigo rounded-3xl p-8 text-white">
        <span className="rounded-full bg-[#FFD447] text-[#363C7A] px-3 py-1 text-xs font-extrabold">
          ADMIN & SUPER ADMIN CONTROL CENTER
        </span>
        <h1 className="text-3xl font-extrabold mt-2">Platform Governance & Catalog</h1>
        <p className="text-sm text-white/80">
          RBAC-protected on backend (`/api/v1/admin/*`). Manage courses, batches, users, and audit logs.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          ["Courses", String(coursesCount)],
          ["Faculty Gurus", "10"],
          ["Active Mode", "Demo Adapter"],
          ["Security", "JWT + RBAC"],
        ].map(([k, v]) => (
          <div key={k} className="glass-card rounded-3xl p-5">
            <div className="text-xs font-bold text-slate-500">{k}</div>
            <div className="text-2xl font-extrabold text-[#363C7A] mt-1">{v}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-3xl p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-[#101828]">Publish New Course Batch</h2>
          <form onSubmit={handleCreateCourse} className="space-y-3">
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Course Title (e.g. NEET Crash Course 2027)"
              className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
            />
            <textarea
              required
              rows={3}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Course overview & target audience..."
              className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
            />
            {status && <div className="text-xs font-bold text-[#159B72]">{status}</div>}
            <button type="submit" className="rounded-xl bg-[#363C7A] px-5 py-2.5 text-xs font-extrabold text-white">
              Create & Publish Course
            </button>
          </form>
        </div>

        <div className="glass-card rounded-3xl p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-[#101828] flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[#363C7A]" /> Super Admin Audit & Role Matrix
          </h2>
          <div className="space-y-2 text-xs">
            {[
              ["STUDENT", "Enrolled learning, tests, Guru AI, Connect, Quick Meet"],
              ["FACULTY", "Assigned courses, student doubts inbox, Quick Meet slots"],
              ["ADMIN", "Course catalog, test series, enrollments & reports"],
              ["SUPER_ADMIN", "Admin accounts, RBAC matrix, system health & audit logs"],
            ].map(([role, perm]) => (
              <div key={role} className="flex items-center justify-between rounded-xl bg-white p-3">
                <span className="font-extrabold text-[#363C7A] inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" /> {role}
                </span>
                <span className="text-slate-600 text-right">{perm}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
