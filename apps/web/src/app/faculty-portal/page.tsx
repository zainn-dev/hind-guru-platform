"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, Calendar, MessageSquare, UploadCloud } from "lucide-react";

export default function FacultyPortalPage() {
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_16px_rgba(1,32,43,0.06)] sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="text-sm font-semibold text-[#1E7330]">Faculty portal · role-protected</span>
          <h1 className="mt-1 text-3xl font-semibold text-[#01202B]">Mr. Razi Akhtar — Faculty Workspace</h1>
          <p className="mt-1 text-sm text-slate-600">Manage assigned batches, student doubts, study notes, and Quick Meet slots.</p>
        </div>
        <Link href="/guru-connect" className="btn-primary shrink-0">
          Open Doubt Inbox
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-[#F8F8F8] p-6 space-y-2">
          <BookOpen className="h-6 w-6 text-[#1E7330]" />
          <div className="font-extrabold text-lg">Assigned Batches (3)</div>
          <p className="text-xs text-slate-600">NEET-UG 1-Year, IIT-JEE 2-Year & Knowledge Train Program.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-[#F8F8F8] p-6 space-y-2">
          <MessageSquare className="h-6 w-6 text-[#1E7330]" />
          <div className="font-extrabold text-lg">Pending Doubts (4)</div>
          <p className="text-xs text-slate-600">Respond to assigned students securely in Guru Connect.</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-[#F8F8F8] p-6 space-y-2">
          <Calendar className="h-6 w-6 text-[#1E7330]" />
          <div className="font-extrabold text-lg">Quick Meet Slots</div>
          <p className="text-xs text-slate-600">2 upcoming 1-on-1 doubt mentoring sessions scheduled.</p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-[#F8F8F8] p-6 space-y-4">
        <h2 className="text-lg font-extrabold text-[#01202B] flex items-center gap-2">
          <UploadCloud className="h-5 w-5 text-[#1E7330]" /> Upload Lecture / Study Material
        </h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setUploadNotice("Lecture queued for processing and added to batch schedule.")}
            className="rounded-xl bg-[#2E9E44] px-5 py-2.5 text-xs font-bold text-white"
          >
            + Upload Recorded Lecture
          </button>
          <button
            type="button"
            onClick={() => setUploadNotice("Study notes PDF attached to NEET-UG Organic Chemistry module.")}
            className="rounded-xl border border-[#2E9E44] px-5 py-2.5 text-xs font-bold text-[#1E7330]"
          >
            + Upload NCERT Notes PDF
          </button>
        </div>
        {uploadNotice && <div className="text-xs font-semibold text-emerald-700">{uploadNotice}</div>}
      </div>
    </div>
  );
}
