import React from "react";
import Link from "next/link";
import { Calendar, MessageSquare } from "lucide-react";
import { FALLBACK_FACULTY } from "../../lib/webClient";

export default function FacultyDirectoryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="glass-card rounded-3xl p-8">
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#363C7A]">
          THEHINDGURU.COM • OUR GURUS
        </span>
        <h1 className="text-3xl font-extrabold text-[#101828] mt-1">Highly Experienced & Decorated Faculty</h1>
        <p className="text-sm text-slate-600 mt-2 max-w-3xl">
          Alumni of prestigious institutions including Jamia Millia Islamia, GB Pant University, CCS University, Agra University & MD University — with over 100 years of collective teaching experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {FALLBACK_FACULTY.map((f) => (
          <div key={f.id} className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between space-y-4">
            <div className="flex items-start gap-4">
              <img
                src={f.imageUrl}
                alt={f.name}
                className="h-16 w-16 rounded-2xl object-cover border-2 border-[#363C7A]"
              />
              <div>
                <span className="rounded-full bg-[#363C7A]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#363C7A]">
                  {f.subject}
                </span>
                <h2 className="text-lg font-extrabold text-[#101828] mt-1">{f.name}</h2>
                <div className="text-xs text-slate-500">{f.qualification}</div>
                <div className="text-xs font-bold text-[#363C7A] mt-0.5">{f.experienceYears}+ Years Experience</div>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{f.bio}</p>
            <div className="flex gap-2 pt-2 border-t border-[#363C7A]/10">
              <Link
                href={`/faculty/${f.id}`}
                className="flex-1 text-center rounded-xl bg-[#363C7A] py-2 text-xs font-bold text-white"
              >
                View Profile
              </Link>
              <Link
                href="/guru-connect"
                className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#363C7A]/25 px-3 py-2 text-xs font-bold text-[#363C7A]"
              >
                <MessageSquare className="h-3.5 w-3.5" /> Ask
              </Link>
              <Link
                href="/guru-quick-meet"
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#FFD447] px-3 py-2 text-xs font-extrabold text-[#363C7A]"
              >
                <Calendar className="h-3.5 w-3.5" /> Meet
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
