import React from "react";
import Link from "next/link";

const FAQS = [
  ["How do I apply for admission or scholarship?", "Visit our Contact page, fill out the enquiry form, or call +91-9206961786. Qualifying students receive up to 90% scholarship (minimum 15%)."],
  ["Which boards and exams are covered?", "NEET-UG, IIT-JEE (Mains & Advanced), Foundation (8th, 9th & 10th), AMU/JMI 11th Entrance, CUET-UG, CLAT, UPSC & Class 11–12 Boards."],
  ["Is there a safe campus for girl students?", "Yes! The Hind Guru Academy explicitly provides a nurturing, disciplined, and safe environment for girls."],
  ["Are Guru AI, Payments, and Quick Meet live?", "They run in clearly labelled Demo Adapter mode until external AI, Razorpay/Stripe, and Video WebRTC credentials are configured in .env."],
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-6">
      <div className="glass-card rounded-3xl p-8">
        <h1 className="text-3xl font-extrabold text-[#101828]">Frequently Asked Questions</h1>
      </div>
      <div className="space-y-4">
        {FAQS.map(([q, a]) => (
          <div key={q} className="glass-card rounded-2xl p-6 space-y-2">
            <h2 className="font-extrabold text-[#363C7A]">{q}</h2>
            <p className="text-sm text-slate-600">{a}</p>
          </div>
        ))}
      </div>
      <Link href="/contact" className="inline-block rounded-xl bg-[#363C7A] px-5 py-2.5 text-sm font-bold text-white">
        Have Another Question? Contact Us
      </Link>
    </div>
  );
}
