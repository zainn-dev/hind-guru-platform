import React from "react";
import Link from "next/link";
import { Award, Calendar, MessageSquare, Users } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { FALLBACK_FACULTY } from "../../lib/webClient";

export default function FacultyDirectoryPage() {
  const { founder, coordinator, advisoryBody } = HIND_GURU_SITE_DATA.prospectus2026;

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Academic Header Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#1E7330] to-[#2E9E44] p-7 sm:p-10 text-white shadow-md">
          <span className="inline-block rounded-full bg-[#FFD447] px-3 py-1 text-xs font-extrabold text-[#14532D]">
            PROSPECTUS 2026 • ACADEMIC TEAM
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-3">
            Leadership &amp; Experienced Faculty
          </h1>
          <p className="text-sm sm:text-base text-white/90 mt-2 max-w-3xl leading-relaxed">
            Subject specialists across Physics, Chemistry, Biology, Zoology, Mathematics, English, Science &amp; SST — guiding top NEET, IIT-JEE, Jamia/AMU, CBSE &amp; Foundation achievers.
          </p>
        </div>

        {/* Founder & Academic Coordinator Leadership Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAF8] p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#2E9E44] px-3 py-1 text-[11px] font-extrabold text-white">
                {founder.title}
              </span>
              <span className="text-xs font-bold text-[#1E7330]">Founder&apos;s Desk</span>
            </div>
            <h2 className="text-2xl font-extrabold text-[#0F172A]">{founder.name}</h2>
            <div className="flex flex-wrap gap-1.5">
              {founder.degrees.map((deg) => (
                <span
                  key={deg}
                  className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-[#1E7330]"
                >
                  {deg}
                </span>
              ))}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">“{founder.message}”</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAF8] p-6 flex flex-col sm:flex-row items-start gap-5">
            <img
              src="/images/faculty/dwijesh-kumar.png"
              alt={coordinator.name}
              className="h-24 w-24 rounded-full object-cover border-2 border-[#2E9E44] bg-white shrink-0"
            />
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-[#ECF8EE] border border-[#BBF7D0] px-3 py-0.5 text-[11px] font-extrabold text-[#1E7330]">
                {coordinator.title} • HGA-FA002
              </span>
              <h2 className="text-2xl font-extrabold text-[#0F172A]">{coordinator.name}</h2>
              <div className="text-xs font-bold text-slate-500">{coordinator.qualification}</div>
              <p className="text-sm text-slate-600 leading-relaxed">“{coordinator.message}”</p>
            </div>
          </div>
        </div>

        {/* All 15 Uploaded Faculty Directory Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-2xl font-extrabold text-[#0F172A]">
              Academic Faculty Directory ({FALLBACK_FACULTY.length})
            </h2>
            <span className="text-xs font-semibold text-slate-500">
              Verified Academic Department Staff Records
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FALLBACK_FACULTY.map((f) => (
              <div
                key={f.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4 shadow-sm hover:border-[#2E9E44] hover:shadow-md transition"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={f.imageUrl}
                    alt={f.name}
                    className="h-20 w-20 rounded-full object-cover border-2 border-[#2E9E44] bg-[#F8FAF8] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-[#ECF8EE] px-2.5 py-0.5 text-[11px] font-bold text-[#1E7330]">
                        {f.subject}
                      </span>
                      {f.employeeCode && (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                          {f.employeeCode}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0F172A] mt-1">{f.name}</h3>
                    <div className="text-xs text-slate-500">{f.qualification}</div>
                    <div className="text-xs font-bold text-[#1E7330] mt-0.5">
                      {f.experienceYears}+ Years Experience
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{f.bio}</p>
                <div className="flex gap-2 pt-3 border-t border-slate-100">
                  <Link
                    href={`/faculty/${f.id}`}
                    className="flex-1 text-center rounded-xl bg-[#2E9E44] hover:bg-[#1E7330] py-2 text-xs font-bold text-white transition"
                  >
                    View Profile
                  </Link>
                  <Link
                    href="/guru-connect"
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold text-[#0F172A] hover:border-[#2E9E44] hover:text-[#1E7330]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" /> Ask
                  </Link>
                  <Link
                    href="/guru-quick-meet"
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#FFD447] px-3 py-2 text-xs font-extrabold text-[#14532D]"
                  >
                    <Calendar className="h-3.5 w-3.5" /> Meet
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Distinguished Advisory Body (Prospectus Page 14) */}
        <div className="rounded-3xl border border-slate-200 bg-[#F8FAF8] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#2E9E44]" />
            <h2 className="text-2xl font-extrabold text-[#0F172A]">Distinguished Advisory Body</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {advisoryBody.map((adv) => (
              <div
                key={adv.name}
                className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#2E9E44]" />
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#1E7330]">
                    {adv.affiliation}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#0F172A]">{adv.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{adv.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
