"use client";

import React, { useState } from "react";
import { Download, FileText } from "lucide-react";

const MATERIALS = [
  { id: "mat-1", title: "IIT-JEE Old Papers & Solutions Archive", category: "IIT_JEE", pages: "48 Pages • Demo PDF" },
  { id: "mat-2", title: "NEET-UG Old Papers & NCERT Line Notes", category: "NEET", pages: "62 Pages • Demo PDF" },
  { id: "mat-3", title: "Organic Chemistry Named Reactions Mindmap", category: "NEET", pages: "18 Pages • Demo PDF" },
  { id: "mat-4", title: "CUET Section III Quantitative Formula Book", category: "CUET_CLAT", pages: "24 Pages • Demo PDF" },
  { id: "mat-5", title: "Class 9 & 10 Foundation Science Question Bank", category: "FOUNDATION", pages: "35 Pages • Demo PDF" },
];

export default function StudyMaterialsPage() {
  const [filter, setFilter] = useState("ALL");
  const [downloaded, setDownloaded] = useState<string | null>(null);

  const list = filter === "ALL" ? MATERIALS : MATERIALS.filter((m) => m.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="glass-card rounded-3xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold text-[#363C7A] uppercase">1000+ LIBRARY • OLD PAPERS • NOTES</span>
          <h1 className="text-3xl font-extrabold text-[#101828] mt-1">Study Materials & Past Papers</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {["ALL", "NEET", "IIT_JEE", "FOUNDATION", "CUET_CLAT"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${
                filter === cat ? "bg-[#363C7A] text-white" : "bg-white text-[#363C7A]"
              }`}
            >
              {cat === "ALL" ? "All" : cat.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {downloaded && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-bold text-emerald-800">
          Demo Download Triggered: {downloaded}. Connect Object Storage (S3/R2) in .env for signed PDF delivery.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((m) => (
          <div key={m.id} className="glass-card rounded-3xl p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="h-11 w-11 rounded-2xl bg-[#363C7A] text-[#FFD447] flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-[#363C7A]">{m.category.replace("_", " ")}</div>
                <h2 className="font-extrabold text-base text-[#101828]">{m.title}</h2>
                <div className="text-xs text-slate-500 mt-1">{m.pages}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDownloaded(m.title)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#363C7A] py-2.5 text-xs font-bold text-[#363C7A] hover:bg-[#363C7A] hover:text-white transition"
            >
              <Download className="h-4 w-4" /> Download Demo PDF
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
