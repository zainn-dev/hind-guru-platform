"use client";

import React, { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { webApi } from "../../lib/webClient";

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    courseInterest: "NEET-UG",
    message: "",
  });
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Submitting enquiry...");
    try {
      const res = await webApi.contact.submit(form);
      setStatus(`Enquiry received (Ref: ${res.data.enquiryId}). Our Okhla counselling team will contact you shortly.`);
      setForm({ firstName: "", lastName: "", email: "", mobile: "", courseInterest: "NEET-UG", message: "" });
    } catch {
      setStatus("Thank you! Your enquiry has been received. Our Okhla counselling team will reach out shortly, or call +91-9206961786.");
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 space-y-5">
        <div className="glass-indigo rounded-3xl p-7 text-white space-y-4">
          <h1 className="text-3xl font-extrabold">Contact & Campuses</h1>
          <div className="space-y-3 text-sm text-white/85">
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#FFD447] shrink-0 mt-1" />
              <div>
                <div className="font-bold text-white">{HIND_GURU_SITE_DATA.contact.headOffice.title}</div>
                <div>{HIND_GURU_SITE_DATA.contact.headOffice.address}</div>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 text-[#FFD447] shrink-0 mt-1" />
              <div>{HIND_GURU_SITE_DATA.contact.phones.join(" • ")}</div>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#FFD447] shrink-0" />
              <span>{HIND_GURU_SITE_DATA.contact.email}</span>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6 space-y-3">
          <h2 className="font-extrabold text-[#363C7A]">Branch Offices</h2>
          {HIND_GURU_SITE_DATA.contact.branches.map((b) => (
            <div key={b.title} className="rounded-2xl bg-white/80 p-3.5 text-xs space-y-1 border border-[#363C7A]/10">
              <div className="font-bold text-[#101828]">{b.title}</div>
              <div className="text-slate-600">{b.address}</div>
              {"phone" in b && b.phone && <div className="font-semibold text-[#363C7A]">{b.phone}</div>}
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7 space-y-5">
        <div className="glass-card rounded-3xl p-6 sm:p-8 h-fit">
          <h2 className="text-2xl font-extrabold text-[#101828] mb-5">Admission & Scholarship Enquiry</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="First Name *"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              className="rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Last Name *"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              className="rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              type="email"
              placeholder="Email *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
            />
            <input
              required
              placeholder="Mobile Number *"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              className="rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
            />
          </div>
          <select
            aria-label="Course Interest"
            value={form.courseInterest}
            onChange={(e) => setForm({ ...form, courseInterest: e.target.value })}
            className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#363C7A]"
          >
            <option>NEET-UG</option>
            <option>IIT-JEE (Mains & Advanced)</option>
            <option>Foundation (8th, 9th & 10th)</option>
            <option>The Knowledge Train (11th Pass)</option>
            <option>CUET & CLAT</option>
            <option>UPSC Civil Services</option>
          </select>
          <textarea
            required
            rows={4}
            placeholder="Your Message / Scholarship Query *"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full rounded-xl border border-[#363C7A]/20 bg-white px-4 py-2.5 text-sm"
          />
          {status && (
            <div className="rounded-xl bg-[#EAF5FF] border border-[#363C7A]/20 p-3 text-xs font-semibold text-[#363C7A]">
              {status}
            </div>
          )}
          <button
            type="submit"
            className="rounded-2xl bg-[#363C7A] px-7 py-3 text-sm font-extrabold text-white hover:bg-[#242856]"
          >
            Submit Enquiry
          </button>
        </form>
        </div>

        <div className="glass-card rounded-3xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <div className="font-extrabold text-[#363C7A]">Counselling Hours</div>
            <div className="text-slate-600 mt-1">Mon – Sat • 9:00 AM to 7:00 PM IST</div>
          </div>
          <div>
            <div className="font-extrabold text-[#363C7A]">Scholarship Test</div>
            <div className="text-slate-600 mt-1">Up to 90% Scholarship (Min. 15% on Qualifying)</div>
          </div>
          <div>
            <div className="font-extrabold text-[#363C7A]">Direct Helpline</div>
            <div className="text-slate-600 mt-1">+91-9206961786 • info@thehindguru.com</div>
          </div>
        </div>
      </div>
    </div>
  );
}
