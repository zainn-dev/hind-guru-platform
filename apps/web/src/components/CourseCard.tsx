import React from "react";
import Link from "next/link";
import { ArrowRight, Atom, BookOpen, Clock, FileCheck2, Landmark, Scale, Stethoscope, type LucideIcon } from "lucide-react";
import type { Course } from "@hind-guru/types";

const CATEGORY_LABEL: Record<string, string> = {
  NEET: "NEET-UG",
  IIT_JEE: "IIT-JEE",
  FOUNDATION: "Foundation",
  CUET_CLAT: "CUET & CLAT",
  UPSC: "UPSC",
};

const CATEGORY_ICON: Record<string, LucideIcon> = {
  NEET: Stethoscope,
  IIT_JEE: Atom,
  FOUNDATION: BookOpen,
  CUET_CLAT: Scale,
  UPSC: Landmark,
};

/** `showPhoto={false}` swaps the faculty photo for the course-category icon (used on the home page). */
export function CourseCard({ course, showPhoto = true }: { course: Course; showPhoto?: boolean }) {
  const Icon = CATEGORY_ICON[course.category] ?? BookOpen;
  return (
    <article className="card-3d group rounded-3xl p-6 flex h-full flex-col">
      <div className="flex items-start gap-4">
        {showPhoto ? (
          <div className="h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-2xl overflow-hidden shrink-0 border border-slate-200 bg-[#ECF8EE]">
            <img src={course.thumbnailUrl} alt="" className="h-full w-full object-cover" loading="lazy" />
          </div>
        ) : (
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#2E9E44] to-[#14532D] text-white shadow-[0_10px_20px_-10px_rgba(20,83,45,0.7)]">
            <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
          </div>
        )}
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-[#FFD447] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#14532D]">
              {CATEGORY_LABEL[course.category] ?? course.category.replace("_", " ")}
            </span>
            {course.batchLabel && (
              <span className="rounded-full bg-[#ECF8EE] px-2.5 py-0.5 text-[10.5px] font-bold text-[#1E7330]">
                {course.batchLabel}
              </span>
            )}
          </div>
          <h3 className="text-base sm:text-[17px] font-extrabold text-[#01202B] leading-snug group-hover:text-[#1E7330] transition">
            {course.title}
          </h3>
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-600 leading-relaxed line-clamp-2">{course.subtitle}</p>

      <div className="mt-3 text-xs font-semibold text-slate-600">
        <span className="text-slate-500">Eligibility:</span> <span className="text-[#1E7330]">{course.classEligibility}</span>
      </div>

      <dl className="mt-5 grid grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200 bg-[#F8FAF8] py-3 text-center">
        <div className="px-1">
          <dt className="sr-only">Duration</dt>
          <dd className="flex items-center justify-center gap-1 text-[13px] font-extrabold text-[#01202B]">
            <Clock className="h-3.5 w-3.5 text-[#2E9E44]" /> {course.durationLabel}
          </dd>
          <div className="text-[11px] text-slate-500 mt-0.5">Duration</div>
        </div>
        <div className="px-1">
          <dt className="sr-only">Lectures</dt>
          <dd className="flex items-center justify-center gap-1 text-[13px] font-extrabold text-[#01202B]">
            <BookOpen className="h-3.5 w-3.5 text-[#2E9E44]" /> {course.lectureCount}+
          </dd>
          <div className="text-[11px] text-slate-500 mt-0.5">Lectures</div>
        </div>
        <div className="px-1">
          <dt className="sr-only">Tests</dt>
          <dd className="flex items-center justify-center gap-1 text-[13px] font-extrabold text-[#01202B]">
            <FileCheck2 className="h-3.5 w-3.5 text-[#2E9E44]" /> {course.testCount}
          </dd>
          <div className="text-[11px] text-slate-500 mt-0.5">Tests</div>
        </div>
      </dl>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-[#2E9E44]">Up to 100% HGST Scholarship</div>
            <div className="text-[11px] text-slate-500 truncate">Merit-based • on qualifying</div>
          </div>
          <Link
            href={`/courses/${course.slug}`}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-[#2E9E44] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#1E7330] transition"
          >
            View Details <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
