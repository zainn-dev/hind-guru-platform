"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";
import { CourseCard } from "../CourseCard";
import { useSiteContent } from "../SiteContentProvider";

/** Which programmes make sense for a student at each stage. */
const STAGES: Array<{ id: string; label: string; courseIds: string[]; isNew?: boolean }> = [
  { id: "8", label: "Class 8", courseIds: ["course-foundation-9-10"] },
  { id: "9", label: "Class 9", courseIds: ["course-foundation-9-10"] },
  { id: "10", label: "Class 10", courseIds: ["course-foundation-9-10", "course-neet-2yr", "course-jee-2yr"] },
  { id: "11", label: "Class 11", courseIds: ["course-neet-2yr", "course-jee-2yr", "course-knowledge-train"] },
  { id: "12", label: "Class 12", courseIds: ["course-neet-1yr", "course-jee-2yr", "course-cuet-clat"] },
  { id: "12p", label: "12th Pass", courseIds: ["course-neet-1yr", "course-cuet-clat"], isNew: true },
  { id: "grad", label: "Graduate", courseIds: ["course-upsc-gs"] },
];

const GOAL_LABELS: Record<string, string> = {
  NEET: "NEET-UG",
  IIT_JEE: "IIT-JEE",
  FOUNDATION: "Foundation & Boards",
  CUET_CLAT: "CUET & CLAT",
  UPSC: "UPSC",
};

export function CourseFinder() {
  const { courses } = useSiteContent();
  const [stageId, setStageId] = useState<string>("12");
  const [goal, setGoal] = useState<string>("ALL");

  const stage = STAGES.find((s) => s.id === stageId)!;

  const stageCourses = useMemo(
    () => stage.courseIds.map((id) => courses.find((c) => c.id === id)).filter((c): c is NonNullable<typeof c> => !!c),
    [stage, courses],
  );

  const goals = useMemo(() => Array.from(new Set(stageCourses.map((c) => c.category))), [stageCourses]);
  const shown = goal === "ALL" ? stageCourses : stageCourses.filter((c) => c.category === goal);

  const pickStage = (id: string) => {
    setStageId(id);
    setGoal("ALL");
  };

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white">
        {/* Step 1 — class */}
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
          <span className="shrink-0 text-[13px] font-semibold text-slate-500 sm:w-28">I&apos;m in</span>
          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 pt-2 -mt-2">
            {STAGES.map((s) => {
              const active = s.id === stageId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => pickStage(s.id)}
                  aria-pressed={active}
                  className={`relative shrink-0 rounded-lg border px-4 py-2 text-[13px] font-semibold transition ${
                    active
                      ? "border-[#01202B] bg-[#01202B] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                  }`}
                >
                  {s.label}
                  {s.isNew && (
                    <span className="absolute -top-2 -right-1.5 rounded bg-[#FFD447] px-1 text-[9px] font-bold leading-[14px] text-[#14532D]">
                      NEW
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2 — goal */}
        <div className="flex flex-col gap-3 border-t border-slate-200 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
          <span className="shrink-0 text-[13px] font-semibold text-slate-500 sm:w-28">Preparing for</span>
          <div className="flex gap-5 overflow-x-auto no-scrollbar">
            {(["ALL", ...goals] as string[]).map((g) => {
              const active = g === goal;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGoal(g)}
                  aria-pressed={active}
                  className={`relative shrink-0 pb-1 text-sm font-semibold transition ${
                    active ? "text-[#1E7330]" : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {g === "ALL" ? "All goals" : GOAL_LABELS[g] ?? g}
                  {active && (
                    <motion.span
                      layoutId="finder-goal-underline"
                      className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-[#2E9E44]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 mb-6 flex flex-wrap items-center justify-between gap-3 text-[13px] text-slate-500">
        <span>
          {shown.length} {shown.length === 1 ? "programme" : "programmes"} for{" "}
          <strong className="font-semibold text-slate-800">{stage.label}</strong>
        </span>
        <a href="#counselling" className="inline-flex items-center gap-1.5 font-semibold text-[#1E7330] hover:underline">
          <PhoneCall className="h-3.5 w-3.5" /> Not sure? Talk to a counsellor
        </a>
      </div>

      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((course) => (
            <motion.div
              key={course.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <CourseCard course={course} showPhoto={false} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-8 text-center">
        <Link href="/courses" className="inline-flex items-center gap-1 text-sm font-semibold text-[#1E7330] hover:underline">
          Browse the full catalogue <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
