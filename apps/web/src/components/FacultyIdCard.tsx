"use client";

import React from "react";
import Link from "next/link";
import { Calendar, MessageSquare } from "lucide-react";
import type { FacultyProfile } from "@hind-guru/types";
import { BrandLogo } from "./BrandLogo";

/**
 * Academic Faculty ID Card matching the official Hind Guru Faculty ID layout (.docx)
 * styled in crisp White + Hind Guru Logo Green (#2E9E44 / #1E7330).
 */
export function FacultyIdCard({
  faculty,
  compact = false,
}: {
  faculty: FacultyProfile;
  compact?: boolean;
}) {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-lg hover:border-[#2E9E44] transition flex flex-col h-full">
      {/* Upper White ID Header */}
      <div className={`bg-white px-4 text-center flex flex-col items-center ${compact ? "pt-3 pb-12" : "pt-4 pb-16"}`}>
        <div className="scale-[0.78] origin-top">
          <BrandLogo />
        </div>
        <div className="text-[10px] font-bold tracking-wide text-slate-500 -mt-1">
          www.thehindguru.com
        </div>
      </div>

      {/* Horizontal Green Accent Band + Overlapping Circular Portrait */}
      <div className="bg-gradient-to-b from-[#2E9E44] to-[#1E7330] text-white flex-1 flex flex-col justify-between px-4 pb-4 relative">
        <div className={`mx-auto rounded-full border-4 border-[#2E9E44] bg-white shadow-md overflow-hidden shrink-0 ${compact ? "h-24 w-24 -mt-12" : "h-28 w-28 -mt-14"}`}>
          <img
            src={faculty.imageUrl}
            alt={faculty.name}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Name & Subject */}
        <div className="text-center mt-2.5 space-y-0.5">
          <h3 className={`${compact ? "text-base" : "text-lg"} font-extrabold text-white leading-snug`}>
            {faculty.name}
          </h3>
          <p className="text-xs italic font-semibold text-[#DCFCE7]">
            {faculty.subject === "Academic Coordinator"
              ? "Academic Coordinator"
              : `Faculty / ${faculty.subject}`}
          </p>
        </div>

        {/* Structured ID Card Metadata Rows matching uploaded .docx */}
        <div className="mt-3 rounded-xl bg-black/15 border border-white/15 px-3.5 py-2.5 text-[11px] space-y-1 text-white/95">
          <div className="flex justify-between gap-2">
            <span className="text-white/75 font-semibold">Depart.</span>
            <span className="font-bold truncate">{faculty.department || "Academic"}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-white/75 font-semibold">Qualification</span>
            <span className="font-bold truncate">{faculty.qualification}</span>
          </div>
          {faculty.employeeCode && (
            <div className="flex justify-between gap-2">
              <span className="text-white/75 font-semibold">Emp. Code</span>
              <span className="font-bold">{faculty.employeeCode}</span>
            </div>
          )}
          <div className="flex justify-between gap-2">
            <span className="text-white/75 font-semibold">Experience</span>
            <span className="font-bold text-[#FFD447]">{faculty.experienceYears}+ Years</span>
          </div>
        </div>

        {/* Action Footer */}
        <div className="mt-3 pt-2.5 border-t border-white/20 flex items-center gap-1.5">
          <Link
            href={`/faculty/${faculty.id}`}
            className="flex-1 text-center rounded-lg bg-white text-[#1E7330] hover:bg-[#ECF8EE] py-1.5 text-[11px] font-extrabold transition"
          >
            Profile
          </Link>
          <Link
            href="/guru-connect"
            className="inline-flex items-center justify-center gap-1 rounded-lg bg-white/15 hover:bg-white/25 border border-white/25 px-2.5 py-1.5 text-[11px] font-bold text-white transition"
          >
            <MessageSquare className="h-3 w-3" /> Ask
          </Link>
          {!compact && (
            <Link
              href="/guru-quick-meet"
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#FFD447] px-2.5 py-1.5 text-[11px] font-extrabold text-[#14532D] transition"
            >
              <Calendar className="h-3 w-3" /> Meet
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
