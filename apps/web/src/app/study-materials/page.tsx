"use client";

import React, { useState } from "react";
import { CheckCircle2, Download, FileText } from "lucide-react";
import { PageHero } from "../../components/PageHero";

const MATERIALS = [
  {
    id: "mat-1",
    filename: "hind-guru-iit-jee-formula-archive.txt",
    title: "IIT-JEE Old Papers & High-Yield Formula Archive",
    category: "IIT_JEE",
    pages: "Physics • Chemistry • Maths",
    content:
      "THE HIND GURU ACADEMY — IIT-JEE HIGH-YIELD FORMULA SHEET\n" +
      "Head Office: D-6, Kalindi Kunj Road, Abul Fazal Enclave, Jamia Nagar, Okhla, New Delhi\n\n" +
      "1. Kinematics: v = u + at, s = ut + 1/2 at^2, Range R = u^2 sin(2θ) / g\n" +
      "2. Rotational Motion: τ = Iα, L = Iω, Parallel Axis I = I_cm + Md^2\n" +
      "3. Calculus: King's Property ∫[a->b] f(x)dx = ∫[a->b] f(a+b-x)dx\n" +
      "4. Chemistry: pH = -log10[H+], ΔG = ΔH - TΔS\n",
  },
  {
    id: "mat-2",
    filename: "hind-guru-neet-ncert-notes.txt",
    title: "NEET-UG Old Papers & NCERT Line Notes",
    category: "NEET",
    pages: "Botany • Zoology • Physics • Chemistry",
    content:
      "THE HIND GURU ACADEMY — NEET-UG NCERT QUICK REVISION NOTES\n" +
      "1. Cell Biology: Golgi apparatus packages & modifies ER proteins into vesicles.\n" +
      "2. Human Physiology: Cardiac cycle duration = 0.8s (Atrial systole 0.1s, Ventricular 0.3s, Joint diastole 0.4s).\n" +
      "3. Breathing: Inspiration occurs when diaphragm & external intercostal muscles contract.\n" +
      "4. Organic Chemistry: Carbocation stability 3° > 2° > 1° > CH3+.\n",
  },
  {
    id: "mat-3",
    filename: "hind-guru-organic-chemistry-mindmap.txt",
    title: "Organic Chemistry Named Reactions Mindmap",
    category: "NEET",
    pages: "GOC • Hydrocarbons • Carbonyls",
    content:
      "THE HIND GURU ACADEMY — NAMED REACTIONS REVISION\n" +
      "• Aldol Condensation: α-H aldehydes/ketones in dil. NaOH -> β-hydroxy carbonyl -> α,β-unsaturated carbonyl.\n" +
      "• Cannizzaro Reaction: Non-α-H aldehydes (HCHO, PhCHO) + conc. NaOH -> alcohol + carboxylate salt.\n" +
      "• SN1 vs SN2: SN1 prefers 3° carbocation & polar protic solvent; SN2 prefers 1° substrate with inversion.\n",
  },
  {
    id: "mat-4",
    filename: "hind-guru-cuet-section3-formulas.txt",
    title: "CUET Section III Quantitative & Reasoning Guide",
    category: "CUET_CLAT",
    pages: "Quantitative • Logical Reasoning • GK",
    content:
      "THE HIND GURU ACADEMY — CUET-UG SECTION III QUICK GUIDE\n" +
      "• Exam Body: NTA (CBT Mode, +1 correct, -0.25 wrong).\n" +
      "• Section IA/IB: Reading Comprehension & Vocabulary (40 of 50 Qs in 45 mins).\n" +
      "• Section II: NCERT Class 12 Domain MCQs (40 of 50 Qs in 45 mins).\n" +
      "• Section III: General Test (60 of 75 Qs in 60 mins).\n",
  },
  {
    id: "mat-5",
    filename: "hind-guru-foundation-9-10-bank.txt",
    title: "Class 9 & 10 Foundation Science & Maths Bank",
    category: "FOUNDATION",
    pages: "Boards • NTSE • AMU/JMI Entrance",
    content:
      "THE HIND GURU ACADEMY — FOUNDATION CLASS 8–10 REVISION\n" +
      "• Newton's Second Law: F = m × a.\n" +
      "• Quadratic Formula: x = (-b ± √(b^2 - 4ac)) / 2a.\n" +
      "• AMU & Jamia Class 11 Entrance Focus: NCERT Science & Maths speed drills.\n",
  },
];

export default function StudyMaterialsPage() {
  const [filter, setFilter] = useState("ALL");
  const [downloaded, setDownloaded] = useState<string | null>(null);

  const list = filter === "ALL" ? MATERIALS : MATERIALS.filter((m) => m.category === filter);

  function triggerDownload(item: (typeof MATERIALS)[number]) {
    const blob = new Blob([item.content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = item.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(item.title);
  }

  return (
    <>
    <PageHero
      crumb="Study Materials"
      eyebrow="Library • Old Papers • Notes"
      title="Study Materials & Past Papers"
      description="Previous year questions, formula archives and NCERT revision notes for NEET, IIT-JEE, Foundation and CUET."
    />
    <div className="container-page py-10 sm:py-14 space-y-6">
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {["ALL", "NEET", "IIT_JEE", "FOUNDATION", "CUET_CLAT"].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            aria-pressed={filter === cat}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition ${
                filter === cat ? "bg-[#2E9E44] border-[#2E9E44] text-white shadow-sm" : "bg-white border-slate-200 text-slate-700 hover:border-[#2E9E44] hover:text-[#1E7330]"
              }`}
          >
            {cat === "ALL" ? "All" : cat.replace("_", " ")}
          </button>
        ))}
      </div>

      {downloaded && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-bold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Downloaded study notes: {downloaded}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((m) => (
          <div key={m.id} className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="h-11 w-11 rounded-2xl bg-[#ECF8EE] text-[#1E7330] flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#1E7330]">{m.category.replace("_", " ")}</div>
                <h2 className="font-extrabold text-base text-[#01202B]">{m.title}</h2>
                <div className="text-xs text-[#667085] mt-1">{m.pages}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => triggerDownload(m)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#2E9E44] py-2.5 text-xs font-bold text-[#1E7330] hover:bg-[#2E9E44] hover:text-white transition"
            >
              <Download className="h-4 w-4" /> Download Study Notes
            </button>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
