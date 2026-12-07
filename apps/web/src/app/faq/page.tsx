"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  ["How do I apply for admission or scholarship?", "Visit our Contact page, fill out the enquiry form, or call +91-9206961786. Qualifying students receive up to 90% scholarship (minimum 15%)."],
  ["Which boards and exams are covered?", "NEET-UG, IIT-JEE (Mains & Advanced), Foundation (8th, 9th & 10th), AMU/JMI 11th Entrance, CUET-UG, CLAT, UPSC & Class 11–12 Boards."],
  ["Is there a safe campus for girl students?", "Yes! The Hind Guru Academy explicitly provides a nurturing, disciplined, and safe environment for girls."],
  ["How do Guru AI, Guru Connect and Quick Meet work?", "Guru AI provides instant 24/7 academic help, Guru Connect enables private student-to-faculty messaging without sharing phone numbers, and Guru Quick Meet lets you reserve 1-on-1 faculty doubt slots."],
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-6">
      <div className="glass-card rounded-3xl p-7">
        <h1 className="text-3xl font-extrabold text-[#162230]">Frequently Asked Questions</h1>
        <p className="text-sm text-[#667085] mt-1">Click any question below to expand or collapse the answer.</p>
      </div>
      <div className="space-y-3">
        {FAQS.map(([q, a], idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={q} className="glass-card rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-extrabold text-sm sm:text-base text-[#1E7330]"
              >
                <span>{q}</span>
                <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
                  <ChevronDown className="h-5 w-5" />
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
                    <p className="px-6 pb-5 pt-1 text-sm text-[#667085] leading-relaxed border-t border-[#2E9E44]/10">
                      {a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      <Link href="/contact" className="inline-block rounded-full bg-[#2E9E44] px-6 py-3 text-sm font-bold text-white">
        Have Another Question? Contact Us
      </Link>
    </div>
  );
}
