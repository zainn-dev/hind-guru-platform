"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { submitLead } from "../../lib/leads";
import { useSiteContent } from "../../components/SiteContentProvider";
import { telHref, waHref } from "../../lib/siteContent";
import { PageHero } from "../../components/PageHero";
import { BranchNetwork } from "../../components/branches/BranchNetwork";

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  courseInterest: "NEET-UG",
  message: "",
};

export default function ContactPage() {
  const { info } = useSiteContent();
  const ADMISSIONS_PHONE = info.phones[0] ?? "";
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await submitLead(form);
      setStatus({ ok: true, text: `Enquiry received (Ref: ${res.enquiryId}). Our counselling team will contact you shortly.` });
      setForm(EMPTY_FORM);
    } catch (err) {
      // Keep what they typed: either fix the field, or send the same details on WhatsApp.
      setStatus({
        ok: false,
        text:
          (err as { status?: number }).status === 400
            ? (err as Error).message
            : "We couldn't send your enquiry just now. Please send it on WhatsApp or call the admissions desk.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const { contact } = HIND_GURU_SITE_DATA;

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Admissions & Counselling"
        title="Contact Us & Our Campuses"
        description="Have a question about admissions, HGST scholarships or hostel facilities? Send us an enquiry or visit our Okhla campus."
      />

      <div className="container-page py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(1,32,43,0.06)] space-y-5">
            <h2 className="text-xl font-semibold text-[#01202B]">Head Office</h2>
            <div className="space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#2E9E44] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#01202B]">{contact.headOffice.title}</div>
                  <div className="leading-relaxed">{contact.headOffice.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-[#2E9E44] shrink-0 mt-0.5" />
                <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-x-4 gap-y-1">
                  {info.phones.map((p) => (
                    <a key={p} href={telHref(p)} className="font-medium text-[#01202B] hover:text-[#1E7330] transition">
                      {p}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#2E9E44] shrink-0" />
                <a href={`mailto:${info.email}`} className="font-medium text-[#01202B] hover:text-[#1E7330] transition">
                  {info.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-[#2E9E44] shrink-0" />
                <span>Mon – Sat • 9:00 AM to 7:00 PM IST</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[#01202B]">Branch Offices</h2>
            {contact.branches.map((b) => (
              <div key={b.title} className="flex items-start gap-3 rounded-2xl bg-[#F8FAF8] border border-slate-200 p-4 text-sm">
                <MapPin className="h-4 w-4 text-[#2E9E44] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-bold text-[#01202B]">{b.title}</div>
                  <div className="text-slate-600 leading-relaxed">{b.address}</div>
                  {"phone" in b && b.phone && <div className="font-semibold text-[#1E7330]">{b.phone}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enquiry form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.12)]">
            <h2 className="text-2xl font-extrabold text-[#01202B]">Admission &amp; Scholarship Enquiry</h2>
            <p className="mt-1 text-sm text-slate-500">Fields marked * are required. We usually respond within one working day.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-first" className="block text-xs font-bold text-slate-700 mb-1.5">First name *</label>
                  <input
                    id="c-first"
                    required
                    autoComplete="given-name"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="c-last" className="block text-xs font-bold text-slate-700 mb-1.5">Last name *</label>
                  <input
                    id="c-last"
                    required
                    autoComplete="family-name"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                    className="field"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="c-email" className="block text-xs font-bold text-slate-700 mb-1.5">Email *</label>
                  <input
                    id="c-email"
                    required
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor="c-mobile" className="block text-xs font-bold text-slate-700 mb-1.5">Mobile number *</label>
                  <input
                    id="c-mobile"
                    required
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    pattern="[0-9+\-\s]{10,15}"
                    title="Enter a valid 10-digit mobile number"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    className="field"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="c-course" className="block text-xs font-bold text-slate-700 mb-1.5">Course of interest</label>
                <select
                  id="c-course"
                  value={form.courseInterest}
                  onChange={(e) => setForm({ ...form, courseInterest: e.target.value })}
                  className="field font-semibold"
                >
                  <option>NEET-UG</option>
                  <option>IIT-JEE (Mains &amp; Advanced)</option>
                  <option>Foundation (8th, 9th &amp; 10th)</option>
                  <option>The Knowledge Train (11th Pass)</option>
                  <option>CUET &amp; CLAT</option>
                  <option>UPSC Civil Services</option>
                </select>
              </div>
              <div>
                <label htmlFor="c-msg" className="block text-xs font-bold text-slate-700 mb-1.5">Your message *</label>
                <textarea
                  id="c-msg"
                  required
                  rows={4}
                  placeholder="Ask about admissions, scholarship test, hostel or batch timings…"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="field resize-y"
                />
              </div>
              {status?.ok && (
                <div role="status" className="flex items-start gap-2 rounded-xl bg-[#ECF8EE] border border-[#BBF7D0] p-3.5 text-sm font-semibold text-[#1E7330]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" /> {status.text}
                </div>
              )}
              {status && !status.ok && (
                <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900">
                  <div className="flex items-start gap-2 font-semibold">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" /> {status.text}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={waHref(info.whatsapp, 
                        `Hi, I have an enquiry.
Name: ${form.firstName} ${form.lastName}
Mobile: ${form.mobile}
Course: ${form.courseInterest}
${form.message}`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !py-2"
                    >
                      Send on WhatsApp
                    </a>
                    <a href={telHref(ADMISSIONS_PHONE)} className="btn-secondary !py-2">
                      <Phone className="h-4 w-4" /> {ADMISSIONS_PHONE}
                    </a>
                  </div>
                </div>
              )}
              <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto disabled:opacity-60">
                <Send className="h-4 w-4" /> {submitting ? "Submitting…" : "Submit Enquiry"}
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-[#F8FAF8] p-6 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
            <div>
              <div className="font-extrabold text-[#1E7330]">Counselling Hours</div>
              <div className="text-slate-600 mt-1">Mon – Sat • 9:00 AM to 7:00 PM IST</div>
            </div>
            <div>
              <div className="font-extrabold text-[#1E7330]">Scholarship Test</div>
              <div className="text-slate-600 mt-1">Up to 100% tuition scholarship via HGST</div>
            </div>
            <div>
              <div className="font-extrabold text-[#1E7330]">Direct Helpline</div>
              <a href={telHref(ADMISSIONS_PHONE)} className="block text-slate-600 mt-1 hover:text-[#1E7330]">{ADMISSIONS_PHONE}</a>
            </div>
          </div>
        </div>
      </div>

      <BranchNetwork className="border-t border-slate-100 bg-[#FAFDFA]" />
    </>
  );
}
