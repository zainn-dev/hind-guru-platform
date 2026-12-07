"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { formatInr } from "@hind-guru/ui";
import type { Course } from "@hind-guru/types";
import { FALLBACK_COURSES, webApi } from "../../lib/webClient";

function CoursesCatalogInner() {
  const params = useSearchParams();
  const initialCat = params.get("category") || "ALL";
  const initialSearch = params.get("search") || "";

  const [courses, setCourses] = useState<Course[]>(FALLBACK_COURSES);
  const [category, setCategory] = useState(initialCat);
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState<"popular" | "lectures">("popular");

  useEffect(() => {
    setCategory(params.get("category") || "ALL");
    setSearch(params.get("search") || "");
  }, [params]);

  useEffect(() => {
    webApi.courses
      .list()
      .then((res) => setCourses(res.data))
      .catch(() => {
        // Keep fallback catalog synced from thehindguru.com
      });
  }, []);

  const filtered = useMemo(() => {
    let list = [...courses];
    if (category !== "ALL") {
      list = list.filter((c) => c.category === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q) ||
          c.classEligibility.toLowerCase().includes(q)
      );
    }
    if (sort === "lectures") {
      list.sort((a, b) => b.lectureCount - a.lectureCount);
    }
    return list;
  }, [courses, category, search, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#1E7330]">
            THE HIND GURU ACADEMY • PROGRAMS
          </span>
          <h1 className="text-3xl font-extrabold text-[#101828] mt-1">All Courses & Batches</h1>
          <p className="text-sm text-slate-600 mt-1">
            NEET, IIT-JEE (Mains & Advanced), Foundation 8th–10th, Knowledge Train, CUET, CLAT & UPSC.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search programs..."
              className="w-full rounded-xl border border-[#2E9E44]/20 bg-white pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E9E44]"
            />
          </div>
          <select
            aria-label="Sort courses"
            value={sort}
            onChange={(e) => setSort(e.target.value as "popular" | "lectures")}
            className="rounded-xl border border-[#2E9E44]/20 bg-white px-4 py-2 text-sm font-semibold text-[#1E7330]"
          >
            <option value="popular">Sort: Recommended</option>
            <option value="lectures">Sort: Most Lectures</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          ["ALL", "All Courses"],
          ["NEET", "NEET-UG"],
          ["IIT_JEE", "IIT-JEE"],
          ["FOUNDATION", "Foundation (8–10)"],
          ["CUET_CLAT", "CUET & CLAT"],
          ["UPSC", "UPSC CSE"],
        ].map(([val, label]) => (
          <button
            key={val}
            type="button"
            onClick={() => setCategory(val!)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition ${
              category === val ? "bg-[#2E9E44] text-white shadow-md" : "glass-card text-[#1E7330] hover:bg-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center space-y-3">
          <div className="text-lg font-extrabold text-[#1E7330]">No matching courses found</div>
          <p className="text-sm text-slate-600">Try clearing your search filter or selecting All Courses.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("ALL");
              setSearch("");
            }}
            className="rounded-xl bg-[#2E9E44] px-5 py-2 text-xs font-bold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c) => (
            <div key={c.id} className="card-3d shimmer-card rounded-[28px] p-6 flex flex-col justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="h-20 w-20 rounded-2xl overflow-hidden shrink-0 shadow-[0_12px_24px_-6px_rgba(46,158,68,0.4)] border-2 border-white bg-[#2E9E44]">
                  <img src={c.thumbnailUrl} alt={c.title} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-[#FFD447] px-2.5 py-0.5 text-[10px] font-extrabold text-[#1E7330]">
                      {c.category.replace("_", " ")}
                    </span>
                    <span className="rounded-full bg-[#2E9E44]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#1E7330]">
                      {c.durationLabel}
                    </span>
                  </div>
                  <h2 className="text-base font-extrabold text-[#162230] leading-snug">{c.title}</h2>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs sm:text-sm text-[#667085] leading-relaxed">{c.subtitle}</p>
                <div className="grid grid-cols-3 gap-2 text-center text-[11px] rounded-2xl bg-white/80 border border-[#2E9E44]/12 py-2.5 px-2 shadow-inner">
                  <div>
                    <div className="font-extrabold text-[#1E7330]">{c.classEligibility.split("/")[0]}</div>
                    <div className="text-[10px] text-[#667085]">Eligibility</div>
                  </div>
                  <div>
                    <div className="font-extrabold text-[#1E7330]">{c.lectureCount}+</div>
                    <div className="text-[10px] text-[#667085]">Lectures</div>
                  </div>
                  <div>
                    <div className="font-extrabold text-[#1E7330]">{c.testCount}</div>
                    <div className="text-[10px] text-[#667085]">Tests</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#2E9E44]/12">
                <div className="min-w-0">
                  <div className="font-extrabold text-xs text-[#2E9E44]">Up to 90% Scholarship</div>
                  <div className="text-[11px] text-[#667085] truncate">{c.scholarshipNote}</div>
                </div>
                <Link
                  href={`/courses/${c.slug}`}
                  className="shrink-0 rounded-full bg-[#2E9E44] px-4 py-2.5 text-xs font-bold text-white shadow-[0_10px_22px_rgba(46,158,68,0.32)] hover:bg-[#1E7330]"
                >
                  Explore
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CoursesPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl p-10 text-sm font-semibold text-[#1E7330]">Loading courses...</div>}>
      <CoursesCatalogInner />
    </Suspense>
  );
}
