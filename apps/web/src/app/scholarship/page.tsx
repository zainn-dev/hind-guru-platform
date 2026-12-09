import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, Phone } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { PageHero } from "../../components/PageHero";
import { HgstRegistrationForm } from "../../components/hgst/HgstRegistrationForm";
import { Countdown } from "../../components/hgst/Countdown";
import { getSettings } from "../../lib/server/data";
import { getSiteInfo } from "../../lib/server/siteContent";
import { telHref } from "../../lib/siteContent";
import { istInstant } from "../../lib/schemas";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "HGST — Hind Guru Scholarship Test",
  description:
    "Register for the Hind Guru Scholarship Test (HGST) and earn up to 100% scholarship on tuition fee for NEET, IIT-JEE and Foundation programmes at The Hind Guru Academy, Okhla.",
};

const STEPS = [
  { n: "01", title: "Register", text: "Fill the short form on this page. Our admissions desk confirms your slot by phone." },
  { n: "02", title: "Take the test", text: "An objective test based on your current class syllabus — no extra preparation needed." },
  { n: "03", title: "Get your result", text: "Your score decides your scholarship slab, up to 100% of the tuition fee." },
  { n: "04", title: "Enrol", text: "Join your batch at the Okhla or Shamli campus with the waiver applied." },
];

const FAQ = [
  {
    q: "Who can take HGST?",
    a: "Students from Class 8th to 12th and 12th-pass students preparing for NEET, IIT-JEE, Foundation, CUET or CLAT.",
  },
  {
    q: "How much scholarship can I get?",
    a: "Up to 100% on the tuition fee, depending on your HGST score and the merit criteria listed on this page.",
  },
  {
    q: "Can scholarships be combined with other aid?",
    a: "Our counsellors will explain how HGST works alongside sibling, girl-candidate and EWS / single-parent support when they call you.",
  },
];

export default async function ScholarshipPage() {
  const settings = await getSettings();
  const upcoming = settings.hgstExamDate && istInstant(settings.hgstExamDate).getTime() > Date.now();
  const { hgstScholarship } = HIND_GURU_SITE_DATA.prospectus2026;
  const phone = (await getSiteInfo()).phones[0] ?? "";

  return (
    <>
      <PageHero
        crumb="HGST Scholarship"
        eyebrow="Hind Guru Scholarship Test"
        title={
          <>
            Earn up to <span className="text-[#1E7330]">100% scholarship</span> on your tuition fee
          </>
        }
        description="One test, one score, and your fee waiver is decided before you join. Open to Class 8th to 12th-pass students."
        actions={
          <>
            <a href="#register" className="btn-primary">
              Register now <ArrowRight className="h-4 w-4" />
            </a>
            <a href={telHref(phone)} className="btn-secondary">
              <Phone className="h-4 w-4" /> {phone}
            </a>
          </>
        }
      />

      {upcoming && (
        <section aria-label="Time left until HGST" className="border-b border-slate-200 bg-[#ECF8EE]">
          <div className="container-page flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#1E7330]">Next HGST</p>
              <p className="text-[17px] font-semibold text-[#01202B]">
                {istInstant(settings.hgstExamDate!).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" })}
              </p>
              {settings.hgstVenue && <p className="text-[13.5px] text-slate-600">{settings.hgstVenue}</p>}
            </div>
            <Countdown examDate={settings.hgstExamDate!} />
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="section">
        <div className="container-page">
          <span className="eyebrow">How it works</span>
          <h2 className="mt-2 text-[26px] sm:text-3xl font-bold text-[#01202B]">Four steps to your scholarship</h2>
          <ol className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="bg-white p-6">
                <div className="font-display text-sm font-bold text-[#2E9E44]">{s.n}</div>
                <h3 className="mt-3 text-base font-bold text-[#01202B]">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Eligibility + documents */}
      <section id="eligibility" className="section scroll-mt-24 bg-[#F8FAF8] border-y border-slate-200">
        <div className="container-page grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <span className="eyebrow">Eligibility</span>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold text-[#01202B]">Who qualifies for a scholarship</h2>
            <ul className="mt-6 space-y-3.5">
              {hgstScholarship.criteria.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#2E9E44]" /> {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <span className="eyebrow">At admission</span>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold text-[#01202B]">Documents to bring</h2>
            <ul className="mt-6 space-y-3.5">
              {hgstScholarship.documentsRequired.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-slate-700">
                  <FileText className="mt-0.5 h-[18px] w-[18px] shrink-0 text-slate-400" /> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Register */}
      <section id="register" className="section scroll-mt-24">
        <div className="container-page grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <span className="eyebrow">Register for HGST</span>
            <h2 className="mt-2 text-[26px] sm:text-3xl font-bold leading-tight text-[#01202B]">
              Reserve your test slot
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              Register online in a minute. You get a registration number straight away — use it with your mobile number to{" "}
              <Link href="/scholarship/admit-card" className="font-medium text-[#1E7330] underline">download your admit card</Link> and,
              later, to check your result.
            </p>
            <div className="mt-8 space-y-5 border-t border-slate-200 pt-6">
              {FAQ.map((f) => (
                <div key={f.q}>
                  <h3 className="text-sm font-semibold text-[#01202B]">{f.q}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </div>
              ))}
            </div>
            <Link href="/faq" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#1E7330] hover:underline">
              More questions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <h3 className="mb-6 text-lg font-bold text-[#01202B]">HGST registration</h3>
            <HgstRegistrationForm open={settings.hgstRegistrationOpen} />
          </div>
        </div>
      </section>
    </>
  );
}
