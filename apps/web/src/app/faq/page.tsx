"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "../../components/PageHero";

const FAQS: Array<[string, string]> = [
  [
    "How do I apply for admission or scholarship?",
    "Visit our Contact page, fill out the enquiry form, or call +91-9206961786. Students can earn up to 100% tuition scholarship through the Hind Guru Scholarship Test (HGST).",
  ],
  [
    "Which boards and exams are covered?",
    "NEET-UG, IIT-JEE (Mains & Advanced), Foundation (8th, 9th & 10th), AMU/JMI 11th Entrance, CUET-UG, CLAT, UPSC & Class 11–12 Boards.",
  ],
  [
    "Is there a safe campus for girl students?",
    "Yes. The Hind Guru Academy runs separate campuses for boys and girls, with a nurturing, disciplined and safe environment for every student.",
  ],
  [
    "What is the HGST scholarship test?",
    "The Hind Guru Scholarship Test (HGST) is our merit-based admission test. Depending on performance, students can receive a tuition scholarship of up to 100%.",
  ],
  [
    "Are classes available online as well as offline?",
    "Yes. Our classroom programs at Okhla are supported by live online classes, recorded lectures, study materials and an online test series.",
  ],
  [
    "How do Guru AI, Guru Connect and Quick Meet work?",
    "Guru AI provides instant 24/7 academic help, Guru Connect enables private student-to-faculty messaging without sharing phone numbers, and Guru Quick Meet lets you reserve 1-on-1 faculty doubt slots.",
  ],
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      <PageHero
        crumb="FAQs"
        eyebrow="Help Centre"
        title="Frequently Asked Questions"
        description="Quick answers about admissions, scholarships, programs and our learning tools."
      />

      <div className="container-page py-10 sm:py-14">
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQS.map(([q, a], idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={q}
                className={`rounded-2xl border bg-white overflow-hidden transition ${
                  isOpen ? "border-[#2E9E44] shadow-[0_10px_24px_-14px_rgba(46,158,68,0.45)]" : "border-slate-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#01202B] hover:text-[#1E7330] transition"
                >
                  <span>{q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                      isOpen ? "bg-[#2E9E44] text-white" : "bg-[#ECF8EE] text-[#1E7330]"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-5 text-sm text-slate-600 leading-relaxed">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <div className="mt-8 rounded-3xl border border-slate-200 bg-[#F8FAF8] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="text-lg font-extrabold text-[#01202B]">Still have a question?</h2>
              <p className="text-sm text-slate-600 mt-1">Our counselling team is available Mon – Sat, 9 AM to 7 PM.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                <MessageCircle className="h-4 w-4" /> Contact Us
              </Link>
              <a href="tel:+919206961786" className="btn-secondary">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
