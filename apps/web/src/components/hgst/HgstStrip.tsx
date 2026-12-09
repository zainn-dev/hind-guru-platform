import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { istInstant, type Settings } from "../../lib/schemas";
import { Countdown } from "./Countdown";

const fmt = (local: string) =>
  istInstant(local).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" });

/** Home-page band: HGST countdown + register button. Hidden when registration is closed and no exam is scheduled. */
export function HgstStrip({ settings }: { settings: Settings }) {
  const upcoming = settings.hgstExamDate && istInstant(settings.hgstExamDate).getTime() > Date.now() - 3 * 36e5;
  if (!upcoming && !settings.hgstRegistrationOpen) return null;

  return (
    <section aria-labelledby="hgst-strip" className="pb-10 sm:pb-14">
      <div className="container-page">
        <div className="flex flex-col gap-6 rounded-2xl bg-[#1E7330] p-6 text-white sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#FFD447]">Hind Guru Scholarship Test</p>
            <h2 id="hgst-strip" className="mt-1 text-[24px] font-semibold leading-snug sm:text-[28px]">
              Win up to 100% scholarship on tuition fee
            </h2>
            <p className="mt-2 text-[14.5px] text-white/85">
              {upcoming ? `Exam on ${fmt(settings.hgstExamDate!)}.` : "Registrations are open."}{" "}
              {settings.hgstLastDate &&
                `Register by ${new Date(settings.hgstLastDate).toLocaleDateString("en-IN", { day: "numeric", month: "long" })}.`}{" "}
              Free online registration for Class 8 to 12th pass.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            {upcoming && <Countdown examDate={settings.hgstExamDate!} tone="dark" />}
            <div className="flex flex-wrap gap-2">
              {settings.hgstRegistrationOpen && (
                <Link href="/scholarship#register" className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFD447] px-5 py-2.5 text-[14px] font-semibold text-[#01202B] hover:bg-[#ffcd24]">
                  Register free <ArrowRight className="h-4 w-4" />
                </Link>
              )}
              <Link href="/scholarship/admit-card" className="inline-flex items-center rounded-lg px-4 py-2.5 text-[14px] font-medium text-white ring-1 ring-white/40 hover:bg-white/10">
                Admit card
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
