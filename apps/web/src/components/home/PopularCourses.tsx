import React from "react";
import Link from "next/link";
import { Atom, BookOpen, ChevronRight, Scale, Stethoscope, TrainFront, Trophy, type LucideIcon } from "lucide-react";

const POPULAR: Array<{ label: string; href: string; icon: LucideIcon; bg: string; fg: string }> = [
  { label: "NEET-UG", href: "/courses/neet-two-year-integrated", icon: Stethoscope, bg: "#E9E5FF", fg: "#6D4BEF" },
  { label: "IIT-JEE", href: "/courses/iit-jee-mains-advanced-two-year", icon: Atom, bg: "#FFF1DB", fg: "#E07B00" },
  { label: "Foundation 8–10", href: "/courses/foundation-9th-10th-olympiad", icon: BookOpen, bg: "#D5F8EA", fg: "#0A9663" },
  { label: "Knowledge Train", href: "/courses/the-knowledge-train-program", icon: TrainFront, bg: "#FCE4EF", fg: "#D0367A" },
  { label: "CUET & CLAT", href: "/courses/cuet-ug-and-clat-mastery", icon: Scale, bg: "#DDEBFF", fg: "#2F6FE4" },
  { label: "HGST Scholarship", href: "/scholarship", icon: Trophy, bg: "#FFF6CC", fg: "#B88700" },
];

/** "Popular Courses" quick-link strip shown right under the home hero. */
export function PopularCourses() {
  return (
    <section className="bg-white">
      <div className="container-page">
        <div className="mx-auto rounded-2xl bg-white p-4 shadow-[0_6px_24px_rgba(1,32,43,0.08)] ring-1 ring-slate-100 sm:p-6 lg:w-[94%]">
          <h2 className="inline-block rounded-full bg-[#FFD447] px-4 py-1 text-[15px] font-semibold text-[#01202B] sm:text-lg">Popular Courses</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {POPULAR.map((p) => (
              <Link
                key={p.label}
                href={p.href}
                className="group/tile flex min-h-[104px] flex-col justify-between rounded-xl p-3.5 transition hover:-translate-y-0.5 hover:shadow-md sm:min-h-[112px]"
                style={{ backgroundColor: p.bg }}
              >
                <p.icon className="h-7 w-7" style={{ color: p.fg }} strokeWidth={1.8} />
                <span className="flex items-center justify-between gap-2 text-[14px] font-medium text-[#01202B]">
                  {p.label}
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover/tile:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
