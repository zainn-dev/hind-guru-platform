"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, Calendar, MessageSquare, UploadCloud } from "lucide-react";

export default function FacultyPortalPage() {
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="glass-indigo rounded-3xl p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="rounded-full bg-[#FFD447] text-[#363C7A] px-3 py-1 text-xs font-extrabold">
            FACULTY PORTAL • ROLE-PROTECTED
          </span>
          <h1 className="text-3xl font-extrabold mt-2">Mr. Razi Akhtar — Faculty Workspace</h1>
          <p className="text-sm text-white/80">Manage assigned batches, student doubts, study notes, and Quick Meet slots.</p>
        </div>
        <Link href="/guru-connect" className="rounded-2xl bg-white text-[#363C7A] px-5 py-2.5 text-xs font-extrabold">
          Open Doubt Inbox
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="glass-card rounded-3xl p-6 space-y-2">
          <BookOpen className="h-6 w-6 text-[#363C7A]" />
          <div className="font-extrabold text-lg">Assigned Batches (3)</div>
          <p className="text-xs text-slate-600">NEET-UG 1-Year, IIT-JEE 2-Year & Knowledge Train Program.</p>
        </div>
        <div className="glass-card rounded-3xl p-6 space-y-2">
          <MessageSquare className="h-6 w-6 text-[#363C7A]" />
          <div className="font-extrabold text-lg">Pending Doubts (4)</div>
          <p className="text-xs text-slate-600">Respond to assigned students securely in Guru Connect.</p>
        </div>
        <div className="glass-card rounded-3xl p-6 space-y-2">
          <Calendar className="h-6 w-6 text-[#363C7A]" />
          <div className="font-extrabold text-lg">Quick Meet Slots</div>
          <p className="text-xs text-slate-600">2 upcoming 1-on-1 doubt mentoring sessions scheduled.</p>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-6 space-y-4">
        <h2 className="text-lg font-extrabold text-[#101828] flex items-center gap-2">
          <UploadCloud className="h-5 w-5 text-[#363C7A]" /> Upload Lecture / Study Material (Demo Adapter)
        </h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setUploadNotice("Demo Lecture queued for S3/HLS Object Storage integration.")}
            className="rounded-xl bg-[#363C7A] px-5 py-2.5 text-xs font-bold text-white"
          >
            + Upload Recorded Lecture
          </button>
          <button
            type="button"
            onClick={() => setUploadNotice("Demo PDF Notes attached to NEET-UG Organic Chemistry module.")}
            className="rounded-xl border border-[#363C7A] px-5 py-2.5 text-xs font-bold text-[#363C7A]"
          >
            + Upload NCERT Notes PDF
          </button>
        </div>
        {uploadNotice && <div className="text-xs font-semibold text-emerald-700">{uploadNotice}</div>}
      </div>
    </div>
  );
}
