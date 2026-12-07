import React from "react";
import { Building2, CheckCircle2, FileDown, GraduationCap, MapPin, ShieldCheck } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";

export default function AboutPage() {
  const { founder, campuses, hostel, branches, groupInstitutions, hgstScholarship } =
    HIND_GURU_SITE_DATA.prospectus2026;

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#1E7330] to-[#2E9E44] p-7 sm:p-10 text-white space-y-4 shadow-md">
          <span className="inline-block rounded-full bg-[#FFD447] text-[#14532D] px-3 py-1 text-xs font-extrabold">
            ABOUT &amp; PROSPECTUS 2026 • THE HIND GURU ACADEMY
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            About {HIND_GURU_SITE_DATA.brand.name}
          </h1>
          <p className="text-sm sm:text-base text-white/90 leading-relaxed">
            {HIND_GURU_SITE_DATA.about.summary}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-[#FFD447] font-bold">
              Founder &amp; Managing Director: {founder.name} ({founder.degrees.join(" • ")})
            </p>
            <a
              href="/docs/hind-guru-prospectus-2026.pdf"
              download="The-Hind-Guru-Academy-Prospectus-2026.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#1E7330] hover:bg-[#ECF8EE] transition shadow-sm"
            >
              <FileDown className="h-4 w-4" /> Download Prospectus 2026 (PDF)
            </a>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 space-y-3 shadow-sm">
            <h2 className="text-xl font-extrabold text-[#1E7330]">Our Vision</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{HIND_GURU_SITE_DATA.about.vision}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-7 space-y-3 shadow-sm">
            <h2 className="text-xl font-extrabold text-[#1E7330]">Our Mission</h2>
            <p className="text-sm text-slate-700 leading-relaxed">{HIND_GURU_SITE_DATA.about.mission}</p>
          </div>
        </div>

        {/* Separate Boys & Girls Campuses + Shams Hostel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAF8] p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-[#2E9E44]" />
              <h2 className="text-xl font-extrabold text-[#0F172A]">Separate Girls &amp; Boys Campuses</h2>
            </div>
            <div className="space-y-3">
              {campuses.map((c) => (
                <div key={c.label} className="rounded-xl bg-white border border-slate-200 p-4">
                  <div className="text-xs font-extrabold text-[#1E7330] uppercase">{c.label}</div>
                  <div className="text-sm font-semibold text-slate-700 mt-1">{c.address}</div>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-[#ECF8EE] border border-[#BBF7D0] p-4 space-y-1.5">
              <div className="text-xs font-extrabold text-[#14532D]">{hgstScholarship.title}</div>
              <div className="text-xs text-[#1E7330] font-semibold">{hgstScholarship.badge}</div>
              <ul className="text-xs text-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-1 pt-1">
                {hgstScholarship.criteria.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#F8FAF8] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#2E9E44]" />
                <h2 className="text-xl font-extrabold text-[#0F172A]">{hostel.name}</h2>
              </div>
              <span className="rounded-full bg-[#2E9E44] px-3 py-0.5 text-[10px] font-extrabold text-white">
                {hostel.subtitle}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-1">
                <div className="font-extrabold text-[#1E7330]">Campus for Girls</div>
                <div className="text-slate-600">{hostel.girls.address}</div>
                <div className="font-bold text-[#0F172A]">
                  {hostel.girls.contactPerson}: {hostel.girls.phone}
                </div>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-1">
                <div className="font-extrabold text-[#1E7330]">Campus for Boys</div>
                <div className="text-slate-600">{hostel.boys.address}</div>
                <div className="font-bold text-[#0F172A]">
                  {hostel.boys.contactPerson}: {hostel.boys.phone}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700">
              {hostel.facilities.map((fac) => (
                <div key={fac} className="flex items-start gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#2E9E44] shrink-0 mt-0.5" />
                  <span>{fac}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] font-semibold text-slate-500">{hostel.timings}</p>
          </div>
        </div>

        {/* Group of Institutions & 8 Centres */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5 shadow-sm">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-[#2E9E44]" />
            <h2 className="text-xl font-extrabold text-[#0F172A]">
              Hind Guru Group of Institutions &amp; 8 Branches
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {groupInstitutions.map((inst) => (
              <div key={inst.name} className="rounded-xl border border-slate-200 bg-[#F8FAF8] p-4 space-y-1">
                <div className="text-sm font-extrabold text-[#1E7330]">{inst.name}</div>
                <div className="text-xs text-slate-600">{inst.detail}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
            {branches.map((b) => (
              <div key={b.city} className="rounded-xl bg-white border border-slate-200 p-3 space-y-1">
                <div className="flex items-center gap-1 text-xs font-extrabold text-[#0F172A]">
                  <MapPin className="h-3.5 w-3.5 text-[#2E9E44] shrink-0" /> {b.city}
                </div>
                <div className="text-[11px] text-slate-600 leading-snug">{b.address}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Values */}
        <div className="rounded-2xl border border-slate-200 bg-white p-7 space-y-4 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#0F172A]">
            Core Values &amp; Educational Philosophy
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">{HIND_GURU_SITE_DATA.about.philosophy}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {HIND_GURU_SITE_DATA.about.coreValues.map((v) => (
              <div key={v} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-[#2E9E44] shrink-0 mt-0.5" />
                <span>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
