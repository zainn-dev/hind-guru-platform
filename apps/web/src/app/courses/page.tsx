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
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#363C7A]">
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
              className="w-full rounded-xl border border-[#363C7A]/20 bg-white pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#363C7A]"
            />
          </div>
          <select
            aria-label="Sort courses"
            value={sort}
            onChange={(e) => setSort(e.target.value as "popular" | "lectures")}
            className="rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2 text-sm font-semibold text-[#363C7A]"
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
              category === val ? "bg-[#363C7A] text-white shadow-md" : "glass-card text-[#363C7A] hover:bg-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 text-center space-y-3">
          <div className="text-lg font-extrabold text-[#363C7A]">No matching courses found</div>
          <p className="text-sm text-slate-600">Try clearing your search filter or selecting All Courses.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("ALL");
              setSearch("");
            }}
            className="rounded-xl bg-[#363C7A] px-5 py-2 text-xs font-bold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c) => (
            <div key={c.id} className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col">
              <div className="h-44 bg-[#363C7A] relative">
                <img src={c.thumbnailUrl} alt={c.title} className="h-full w-full object-cover opacity-85" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#363C7A]/90 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-[#FFD447] px-3 py-1 text-[11px] font-extrabold text-[#363C7A]">
                  {c.category.replace("_", " ")}
                </span>
                <div className="absolute bottom-3 left-4 text-white text-xs font-semibold">
                  {c.classEligibility} • {c.durationLabel}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h2 className="text-lg font-extrabold text-[#101828]">{c.title}</h2>
                  <p className="text-sm text-slate-600 mt-1.5">{c.subtitle}</p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#363C7A]/10">
                  <div>
                    <div className="font-extrabold text-[#363C7A]">{formatInr(c.priceInr)}</div>
                    <div className="text-[11px] text-slate-500">{c.scholarshipNote}</div>
                  </div>
                  <Link
                    href={`/courses/${c.slug}`}
                    className="rounded-xl bg-[#363C7A] px-4 py-2 text-xs font-bold text-white hover:bg-[#242856]"
                  >
                    Explore
                  </Link>
                </div>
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
    <Suspense fallback={<div className="mx-auto max-w-7xl p-10 text-sm font-semibold text-[#363C7A]">Loading courses...</div>}>
      <CoursesCatalogInner />
    </Suspense>
  );
}
