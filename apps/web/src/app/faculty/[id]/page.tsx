import React from "react";
import Link from "next/link";
import { Calendar, MessageSquare } from "lucide-react";
import { FALLBACK_FACULTY } from "../../../lib/webClient";

export default function FacultyProfilePage({ params }: { params: { id: string } }) {
  const { id } = params;
  const faculty = FALLBACK_FACULTY.find((f) => f.id === id) || FALLBACK_FACULTY[0]!;

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <Link href="/faculty" className="text-xs font-bold text-[#363C7A] hover:underline">
        ← Back to Faculty Directory
      </Link>
      <div className="glass-card rounded-3xl p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <img
            src={faculty.imageUrl}
            alt={faculty.name}
            className="h-28 w-28 rounded-3xl object-cover border-4 border-[#363C7A]"
          />
          <div className="space-y-1.5">
            <span className="rounded-full bg-[#FFD447] px-3 py-1 text-xs font-extrabold text-[#363C7A]">
              {faculty.subject} • {faculty.experienceYears}+ Years Experience
            </span>
            <h1 className="text-3xl font-extrabold text-[#101828]">{faculty.name}</h1>
            <p className="text-sm font-semibold text-slate-600">{faculty.qualification}</p>
            <p className="text-xs text-[#363C7A] font-semibold">Availability: {faculty.availability}</p>
          </div>
        </div>
        <p className="text-base text-slate-700 leading-relaxed">{faculty.bio}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/guru-connect"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#363C7A] px-5 py-3 text-sm font-bold text-white"
          >
            <MessageSquare className="h-4 w-4" /> Message via Guru Connect
          </Link>
          <Link
            href="/guru-quick-meet"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#FFD447] px-5 py-3 text-sm font-extrabold text-[#363C7A]"
          >
            <Calendar className="h-4 w-4" /> Book 1-on-1 Quick Meet
          </Link>
        </div>
      </div>
    </div>
  );
}
