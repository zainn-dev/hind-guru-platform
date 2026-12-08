import React from "react";
import Link from "next/link";
import type { FacultyProfile } from "@hind-guru/types";

/** Vedantu-style teacher card: light tile, round portrait, dark info box with an experience pill. */
export function TeacherCard({ f }: { f: Pick<FacultyProfile, "id" | "name" | "imageUrl" | "subject" | "qualification" | "experienceYears"> }) {
  return (
    <Link
      href={`/faculty/${f.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-[#F3F5F4] p-3 transition hover:shadow-md"
    >
      <div className="flex justify-center pt-4">
        <img
          src={f.imageUrl}
          alt={f.name}
          loading="lazy"
          className="h-32 w-32 rounded-full object-cover transition group-hover:scale-[1.03] sm:h-40 sm:w-40"
        />
      </div>
      <div className="mt-4 flex-1 rounded-xl bg-[#0F2E1C] px-3 py-4 text-center text-white">
        <span className="inline-block rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-[#01202B]">
          {f.experienceYears}+ years exp
        </span>
        <div className="mt-2 text-[15px] font-semibold sm:text-base">{f.name.replace(/^(Mr\.|Ms\.|Mrs\.)\s*/, "")}</div>
        <div className="text-[13px] text-white/80">{f.subject} teacher</div>
        <div className="mt-0.5 truncate text-[12px] font-medium text-[#FFD447]">{f.qualification}</div>
      </div>
    </Link>
  );
}
