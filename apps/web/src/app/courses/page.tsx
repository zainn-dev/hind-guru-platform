"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import type { Course } from "@hind-guru/types";
import { FALLBACK_COURSES, webApi } from "../../lib/webClient";
import { CourseCard } from "../../components/CourseCard";
import { PageHero } from "../../components/PageHero";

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
    <>
      <PageHero
        crumb="Courses"
        eyebrow="Programs 2026–27"
        title="All Courses & Batches"
        description="NEET, IIT-JEE (Mains & Advanced), Foundation 8th–10th, The Knowledge Train, CUET, CLAT & UPSC — with up to 100% HGST scholarship."
      />

      <div className="container-page py-10 sm:py-14 space-y-8">
        {/* Toolbar: category filters + search + sort */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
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
                aria-pressed={category === val}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition ${
                  category === val
                    ? "bg-[#2E9E44] border-[#2E9E44] text-white shadow-sm"
                    : "bg-white border-slate-200 text-slate-700 hover:border-[#2E9E44] hover:text-[#1E7330]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search programs..."
                aria-label="Search programs"
                className="field !pl-10"
              />
            </div>
            <select
              aria-label="Sort courses"
              value={sort}
              onChange={(e) => setSort(e.target.value as "popular" | "lectures")}
              className="field sm:!w-auto font-semibold text-[#1E7330]"
            >
              <option value="popular">Sort: Recommended</option>
              <option value="lectures">Sort: Most Lectures</option>
            </select>
          </div>
        </div>

        <p className="text-sm text-slate-500">
          Showing <span className="font-bold text-[#01202B]">{filtered.length}</span> program{filtered.length === 1 ? "" : "s"}
        </p>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-[#F8FAF8] p-12 text-center space-y-3">
            <div className="text-lg font-extrabold text-[#01202B]">No matching courses found</div>
            <p className="text-sm text-slate-600">Try clearing your search or selecting All Courses.</p>
            <button
              type="button"
              onClick={() => {
                setCategory("ALL");
                setSearch("");
              }}
              className="btn-primary !py-2.5"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default function CoursesPage() {
  return (
    <Suspense fallback={<div className="container-page py-16 text-sm font-semibold text-[#1E7330]">Loading courses...</div>}>
      <CoursesCatalogInner />
    </Suspense>
  );
}
