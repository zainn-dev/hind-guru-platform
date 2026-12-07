import React from "react";
import Link from "next/link";
import { Calendar, MessageSquare } from "lucide-react";
import { FALLBACK_FACULTY } from "../../../lib/webClient";

export default function FacultyProfilePage({ params }: { params: { id: string } }) {
  const { id } = params;
  const faculty = FALLBACK_FACULTY.find((f) => f.id === id) || FALLBACK_FACULTY[0]!;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 space-y-5">
      <Link href="/faculty" className="text-xs font-bold text-[#1E7330] hover:underline">
        ← Back to Faculty Directory
      </Link>
      <div className="rounded-3xl border border-slate-200 bg-white p-8 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <img
            src={faculty.imageUrl}
            alt={faculty.name}
            className="h-28 w-28 rounded-full object-cover border-4 border-[#2E9E44] bg-[#F8FAF8]"
          />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#ECF8EE] border border-[#BBF7D0] px-3 py-1 text-xs font-extrabold text-[#1E7330]">
                {faculty.subject} • {faculty.experienceYears}+ Years Experience
              </span>
              {faculty.employeeCode && (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                  ID: {faculty.employeeCode}
                </span>
              )}
            </div>
            <h1 className="text-3xl font-extrabold text-[#0F172A]">{faculty.name}</h1>
            <p className="text-sm font-semibold text-slate-600">{faculty.qualification}</p>
            <p className="text-xs text-[#1E7330] font-semibold">
              Availability: {faculty.availability}
            </p>
          </div>
        </div>
        <p className="text-base text-slate-700 leading-relaxed">{faculty.bio}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/guru-connect"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2E9E44] hover:bg-[#1E7330] px-5 py-3 text-sm font-bold text-white transition"
          >
            <MessageSquare className="h-4 w-4" /> Message via Guru Connect
          </Link>
          <Link
            href="/guru-quick-meet"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FFD447] px-5 py-3 text-sm font-extrabold text-[#14532D]"
          >
            <Calendar className="h-4 w-4" /> Book 1-on-1 Quick Meet
          </Link>
        </div>
      </div>
    </div>
  );
}
