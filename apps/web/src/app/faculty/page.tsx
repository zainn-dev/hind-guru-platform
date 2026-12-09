import React from "react";
import type { Metadata } from "next";
import { Award, Users } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { FacultyShuffleGrid } from "../../components/faculty/FacultyShuffleGrid";
import { getFaculty } from "../../lib/server/siteContent";
import { PageHero } from "../../components/PageHero";

export const metadata: Metadata = {
  title: "Faculty",
  description: "Leadership and experienced academic faculty of The Hind Guru Academy for NEET, IIT-JEE and Foundation.",
};

export const revalidate = 300;

export default async function FacultyDirectoryPage() {
  const { founder, coordinator, advisoryBody } = HIND_GURU_SITE_DATA.prospectus2026;
  const faculty = await getFaculty();

  return (
    <div className="bg-white">
      <PageHero
        crumb="Faculty"
        eyebrow="Academic Team 2026"
        title="Leadership & Experienced Faculty"
        description="Subject specialists across Physics, Chemistry, Biology, Zoology, Mathematics, English, Science & SST — guiding top NEET, IIT-JEE, Jamia/AMU, CBSE & Foundation achievers."
      />
      <div className="container-page py-12 sm:py-16 space-y-12">

        {/* Founder & Academic Coordinator Leadership Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAF8] p-6 space-y-3">
            {/* label above, badge on its own line on narrow screens: neither may break mid-phrase */}
            <div className="flex flex-col items-start gap-2 sm:flex-row-reverse sm:items-center sm:justify-between">
              <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.14em] text-[#1E7330]">
                Founder&apos;s Desk
              </span>
              <span className="whitespace-nowrap rounded-full bg-[#2E9E44] px-3 py-1 text-[11px] font-extrabold text-white">
                {founder.title}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-[#01202B]">{founder.name}</h2>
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
              <h2 className="text-2xl font-extrabold text-[#01202B]">{coordinator.name}</h2>
              <div className="text-xs font-bold text-slate-500">{coordinator.qualification}</div>
              <p className="text-sm text-slate-600 leading-relaxed">“{coordinator.message}”</p>
            </div>
          </div>
        </div>

        {/* All 15 Uploaded Faculty Directory Cards */}
        <FacultyShuffleGrid faculty={faculty} />

        {/* Distinguished Advisory Body (Prospectus Page 14) */}
        <div className="rounded-3xl border border-slate-200 bg-[#F8FAF8] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#2E9E44]" />
            <h2 className="text-2xl font-extrabold text-[#01202B]">Distinguished Advisory Body</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {advisoryBody.map((adv) => (
              <div
                key={adv.name}
                className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#2E9E44]" />
                  <span className="text-[12px] font-semibold text-[#1E7330]">
                    {adv.affiliation}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#01202B]">{adv.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{adv.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
