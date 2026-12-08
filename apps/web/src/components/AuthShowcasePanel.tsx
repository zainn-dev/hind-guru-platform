import React from "react";
import { CheckCircle2, GraduationCap, PlayCircle, Sparkles, Trophy, Users } from "lucide-react";
import { ClimbScene, StudyDeskScene } from "./illustrations/AuthScenes";
import { Doodle } from "./illustrations/Doodles";

const COPY = {
  login: {
    eyebrow: "Welcome back",
    title: (
      <>
        Your classroom is <span className="relative whitespace-nowrap text-[#1E7330]">waiting for you<Underline /></span>
      </>
    ),
    text: "Pick up right where you left off — live lectures, weekly NTA-pattern tests, notes and 1-on-1 doubt clearing.",
    points: ["Live & recorded classes", "Weekly mock tests", "Guru AI doubt help"],
  },
  register: {
    eyebrow: "Join Hind Guru",
    title: (
      <>
        Start climbing towards <span className="relative whitespace-nowrap text-[#1E7330]">your dream rank<Underline /></span>
      </>
    ),
    text: "NEET-UG, IIT-JEE, Foundation, CUET, CLAT & UPSC — with up to 100% HGST tuition scholarship for meritorious students.",
    points: ["Free account in 30 sec", "Scholarship test access", "Expert faculty mentors"],
  },
} as const;

function Underline() {
  return (
    <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true" className="absolute left-0 -bottom-1.5 h-2.5 w-full text-[#FFD447]">
      <path d="M2 8 C50 2 120 2 198 7" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function FloatCard({
  className,
  delay = "0s",
  icon,
  title,
  sub,
}: {
  className: string;
  delay?: string;
  icon: React.ReactNode;
  title: string;
  sub: string;
}) {
  return (
    <div
      className={`dd-card absolute flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white/95 px-3 py-2 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.25)] ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#ECF8EE] text-[#2E9E44]">{icon}</span>
      <span className="leading-tight">
        <span className="block text-[11.5px] font-extrabold text-[#01202B] whitespace-nowrap">{title}</span>
        <span className="block text-[10.5px] font-semibold text-slate-500 whitespace-nowrap">{sub}</span>
      </span>
    </div>
  );
}

export function AuthShowcasePanel({ mode }: { mode: "login" | "register" }) {
  const copy = COPY[mode];

  return (
    <div className="relative h-full overflow-hidden rounded-3xl border border-[#D7EEDC] bg-[#F4FAF5] p-6 sm:p-8 flex flex-col">
      {/* paper dots + doodles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(#2E9E44_0.7px,transparent_0.7px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />
      <Doodle name="spiral" className="absolute right-6 top-6 h-9 w-9 text-[#2E9E44]/50 dd-spin" />
      <Doodle name="sparkle" className="absolute right-20 top-16 h-4 w-4 text-[#FFD447] dd-twinkle" />

      <div className="relative">
        <span className="eyebrow">{copy.eyebrow}</span>
        <h2 className="mt-3 text-2xl sm:text-[28px] font-extrabold leading-tight text-[#01202B] max-w-md">{copy.title}</h2>
        <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-md">{copy.text}</p>
      </div>

      {/* Illustration stage */}
      <div className="relative mt-4 flex-1 flex items-end justify-center min-h-[250px]">
        {mode === "login" ? (
          <StudyDeskScene className="w-full max-w-[420px] h-auto" />
        ) : (
          <ClimbScene className="w-full max-w-[420px] h-auto" />
        )}

        {mode === "login" ? (
          <>
            <FloatCard
              className="left-0 top-6 hidden sm:flex"
              icon={<PlayCircle className="h-4 w-4" />}
              title="Live: Organic Chemistry"
              sub="Starts in 5 min"
            />
            <FloatCard
              className="right-0 bottom-1 hidden sm:flex"
              delay="1.2s"
              icon={<Trophy className="h-4 w-4" />}
              title="Mock Test • 92%"
              sub="Rank improved ↑ 140"
            />
          </>
        ) : (
          <>
            <FloatCard
              className="left-0 top-4 hidden sm:flex"
              icon={<GraduationCap className="h-4 w-4" />}
              title="HGST Scholarship"
              sub="Up to 100% tuition"
            />
            <FloatCard
              className="right-0 -top-2 hidden sm:flex"
              delay="1.2s"
              icon={<Users className="h-4 w-4" />}
              title="Separate campuses"
              sub="Boys & Girls • Okhla"
            />
          </>
        )}
      </div>

      <ul className="relative mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
        {copy.points.map((p, i) => (
          <li
            key={p}
            className="flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-3 py-2.5 text-xs font-bold text-[#01202B]"
          >
            {i === 0 ? (
              <Sparkles className="h-4 w-4 shrink-0 text-[#E5B800]" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2E9E44]" />
            )}
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
