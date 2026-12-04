"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { CheckCircle2, ChevronDown, Lock, PlayCircle, ShieldCheck, X } from "lucide-react";
import { formatInr } from "@hind-guru/ui";
import type { Course } from "@hind-guru/types";
import { FALLBACK_COURSES, FALLBACK_FACULTY, getSavedSession, webApi } from "../../../lib/webClient";

export default function CourseDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const [course, setCourse] = useState<Course | null>(
    FALLBACK_COURSES.find((c) => c.slug === params.slug || c.id === params.slug) || FALLBACK_COURSES[0] || null
  );
  const [openModule, setOpenModule] = useState<string | null>(null);
  const [previewLesson, setPreviewLesson] = useState<string | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!params.slug) return;
    webApi.courses
      .bySlug(params.slug)
      .then((res) => {
        setCourse(res.data);
        setOpenModule(res.data.modules[0]?.id || null);
      })
      .catch(() => {
        const local = FALLBACK_COURSES.find((c) => c.slug === params.slug || c.id === params.slug);
        if (local) {
          setCourse(local);
          setOpenModule(local.modules[0]?.id || null);
        }
      });
  }, [params.slug]);

  if (!course) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-[#363C7A]">Course Not Found</h1>
        <Link href="/courses" className="inline-block rounded-xl bg-[#363C7A] px-5 py-2.5 text-sm font-bold text-white">
          Browse All Courses
        </Link>
      </div>
    );
  }

  const courseFaculty = FALLBACK_FACULTY.filter((f) => course.facultyIds.includes(f.id));

  async function handleDemoPayment() {
    const session = getSavedSession();
    if (!session) {
      router.push("/login");
      return;
    }
    setCheckoutStatus("Creating sandbox order...");
    try {
      const orderRes = await webApi.payments.createOrder(course!.id);
      await webApi.payments.verifyDemo(orderRes.data.id, "PAID");
      setCheckoutStatus("Enrollment Confirmed (Demo Sandbox)! Redirecting to Student Dashboard...");
      setTimeout(() => router.push("/dashboard"), 1200);
    } catch {
      setCheckoutStatus("Demo Sandbox Enrolled Locally! Start apps/api for server-persisted receipt.");
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Banner */}
      <div className="glass-indigo rounded-3xl p-7 sm:p-10 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full bg-[#FFD447] text-[#363C7A] px-3 py-1">
              {course.category.replace("_", " ")}
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1">{course.batchLabel}</span>
            <span className="rounded-full bg-white/15 px-3 py-1">{course.classEligibility}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">{course.title}</h1>
          <p className="text-sm sm:text-base text-white/85">{course.description}</p>
        </div>

        <div className="lg:col-span-4 glass-card rounded-3xl p-6 text-[#101828] space-y-4 bg-white/95">
          <div className="text-xs font-bold text-[#363C7A] uppercase">Batch Admission & Scholarship</div>
          <div className="text-2xl font-extrabold text-[#363C7A]">
            {course.priceInr !== null ? formatInr(course.priceInr) : "Up to 90% Scholarship"}
          </div>
          <div className="text-xs text-slate-600">{course.scholarshipNote}</div>
          <button
            type="button"
            onClick={() => setCheckoutOpen(true)}
            className="w-full rounded-2xl bg-[#363C7A] py-3 text-sm font-extrabold text-white shadow-lg hover:bg-[#242856]"
          >
            Enroll Now in Batch
          </button>
          <Link
            href="/contact"
            className="block w-full text-center rounded-2xl border border-[#363C7A]/25 py-2.5 text-xs font-bold text-[#363C7A]"
          >
            Apply for Admission & Fee Details
          </Link>
        </div>
      </div>

      {/* Outcomes & Curriculum */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-extrabold text-[#101828]">Key Learning Outcomes</h2>
            <div className="space-y-2.5">
              {course.outcomes.map((o) => (
                <div key={o} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-[#159B72] shrink-0 mt-0.5" />
                  <span>{o}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-extrabold text-[#101828]">Course Curriculum & Modules</h2>
            {course.modules.length === 0 ? (
              <p className="text-sm text-slate-600">
                Full module schedule is distributed upon admission orientation at Okhla / South Ex campus.
              </p>
            ) : (
              <div className="space-y-3">
                {course.modules.map((mod) => (
                  <div key={mod.id} className="rounded-2xl border border-[#363C7A]/15 bg-white/80 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenModule(openModule === mod.id ? null : mod.id)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm text-[#101828]"
                    >
                      <span>
                        {mod.title} <span className="text-xs font-medium text-[#363C7A]">({mod.subject})</span>
                      </span>
                      <ChevronDown className={`h-4 w-4 transition ${openModule === mod.id ? "rotate-180" : ""}`} />
                    </button>
                    {openModule === mod.id && (
                      <div className="px-5 pb-4 space-y-2 border-t border-slate-100 pt-3">
                        {mod.lessons.map((les) => (
                          <div
                            key={les.id}
                            className="flex items-center justify-between rounded-xl bg-[#F4F7FF] px-4 py-2.5 text-sm"
                          >
                            <div className="flex items-center gap-2.5">
                              {les.isFreePreview ? (
                                <PlayCircle className="h-4 w-4 text-[#159B72]" />
                              ) : (
                                <Lock className="h-4 w-4 text-slate-400" />
                              )}
                              <span className="font-medium text-slate-800">{les.title}</span>
                            </div>
                            {les.isFreePreview ? (
                              <button
                                type="button"
                                onClick={() => setPreviewLesson(les.title)}
                                className="rounded-lg bg-[#363C7A] px-3 py-1 text-xs font-bold text-white"
                              >
                                Preview ({les.durationMinutes}m)
                              </button>
                            ) : (
                              <span className="text-xs font-semibold text-slate-500">Enrolled Only</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Faculty Sidebar */}
        <div className="lg:col-span-4 space-y-5">
          <div className="glass-card rounded-3xl p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[#101828]">Program Faculty</h2>
            <div className="space-y-3">
              {courseFaculty.map((f) => (
                <Link
                  key={f.id}
                  href={`/faculty/${f.id}`}
                  className="flex items-center gap-3 rounded-2xl bg-white/80 p-3 border border-[#363C7A]/10 hover:border-[#363C7A]"
                >
                  <img src={f.imageUrl} alt={f.name} className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <div className="font-bold text-sm text-[#101828]">{f.name}</div>
                    <div className="text-xs text-[#363C7A] font-semibold">
                      {f.subject} • {f.experienceYears}+ yrs
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {previewLesson && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-lg w-full p-6 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-[#363C7A]">Free Lesson Preview</h3>
              <button type="button" onClick={() => setPreviewLesson(null)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#363C7A] text-white p-8 text-center space-y-3">
              <PlayCircle className="h-12 w-12 text-[#FFD447] mx-auto animate-pulse" />
              <div className="font-bold text-base">{previewLesson}</div>
              <p className="text-xs text-white/80">
                Preview lesson ready for enrolled students & scholarship applicants. Enroll to unlock all modules and notes.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-md w-full p-6 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-[#363C7A]">Confirm Batch Enrollment</h3>
              <button type="button" onClick={() => setCheckoutOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#EAF5FF] p-4 text-sm space-y-1">
              <div className="font-bold text-[#101828]">{course.title}</div>
              <div className="text-[#363C7A] font-extrabold text-base">{course.scholarshipNote}</div>
              <div className="text-xs text-slate-600 flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-[#159B72]" /> Verified enrollment unlocks your Student Dashboard & live schedule.
              </div>
            </div>
            {checkoutStatus && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-emerald-800">
                {checkoutStatus}
              </div>
            )}
            <button
              type="button"
              onClick={handleDemoPayment}
              className="w-full rounded-2xl bg-[#363C7A] py-3 text-sm font-extrabold text-white hover:bg-[#242856]"
            >
              Confirm Enrollment & Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
