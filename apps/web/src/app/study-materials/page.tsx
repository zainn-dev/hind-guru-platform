"use client";

import React, { useEffect, useRef, useState } from "react";
import { BookOpen, CalendarDays, ChevronDown, ClipboardCheck, Download, FileText, Layers } from "lucide-react";
import { PageHero } from "../../components/PageHero";
import { StudentDetailsForm, StudentDialog, getSavedStudent, sendQuickLead } from "../../components/StudentDetails";
import { NOTES, PAPER_BATCHES, TOTAL_TESTS, type DocFile, type Note, type PaperBatch } from "../../lib/studyLibrary";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function fmtDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${String(d).padStart(2, "0")} ${MONTHS[m - 1]} ${y}`;
}
const meta = (file: DocFile) => `${file.pages} ${file.pages === 1 ? "page" : "pages"} · ${file.mb < 0.2 ? "< 0.2" : file.mb.toFixed(1)} MB`;

const SUBJECT_TONE: Record<Note["subject"], string> = {
  Physics: "bg-sky-50 text-sky-800 border-sky-200",
  Chemistry: "bg-amber-50 text-amber-800 border-amber-200",
  Botany: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Zoology: "bg-rose-50 text-rose-800 border-rose-200",
};

type Tab = "papers" | "notes";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition ${
        active ? "bg-[#2E9E44] border-[#2E9E44] text-white shadow-sm" : "bg-white border-slate-200 text-slate-700 hover:border-[#2E9E44] hover:text-[#1E7330]"
      }`}
    >
      {children}
    </button>
  );
}

/** A PDF waiting for the student's name + mobile before it opens. */
type PendingPdf = { href: string; detail: string; download: boolean };

function PdfButton({ file, label, primary, detail }: { file: DocFile; label: string; primary?: boolean; detail: string }) {
  return (
    <a
      href={file.href}
      data-pdf={`${detail} · ${label}`}
      target="_blank"
      rel="noopener"
      className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition whitespace-nowrap ${
        primary
          ? "bg-[#2E9E44] text-white hover:bg-[#1E7330]"
          : "border border-[#2E9E44] text-[#1E7330] hover:bg-[#2E9E44] hover:text-white"
      }`}
    >
      {primary ? <FileText className="h-3.5 w-3.5 shrink-0" /> : <ClipboardCheck className="h-3.5 w-3.5 shrink-0" />}
      {label}
    </a>
  );
}

function BatchCard({ batch, open, onToggle }: { batch: PaperBatch; open: boolean; onToggle: () => void }) {
  const tests = [...batch.tests].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section className="glass-card rounded-3xl overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center gap-4 p-5 sm:p-6 text-left hover:bg-[#2E9E44]/5 transition"
      >
        <div className="h-12 w-12 rounded-2xl bg-[#2E9E44] text-[#FFD447] flex items-center justify-center shrink-0 font-extrabold text-sm">
          {batch.exam}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-extrabold text-base sm:text-lg text-[#01202B]">{batch.name}</h3>
          <div className="text-xs text-[#667085] mt-0.5">
            {batch.classLabel} · {batch.marks}
          </div>
        </div>
        <span className="hidden sm:inline-flex rounded-full bg-[#ECF8EE] px-3 py-1 text-[11px] font-bold text-[#1E7330]">
          {batch.tests.length} {batch.tests.length === 1 ? "test" : "tests"}
        </span>
        <ChevronDown className={`h-5 w-5 text-[#1E7330] shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="border-t border-slate-100 divide-y divide-slate-100">
          <p className="px-5 sm:px-6 py-3 text-xs text-[#667085] bg-slate-50/60">{batch.blurb}</p>
          {tests.map((t) => (
            <article key={t.id} className="px-5 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-extrabold text-sm text-[#01202B]">{t.label}</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#667085]">
                    <CalendarDays className="h-3.5 w-3.5" /> {fmtDate(t.date)}
                  </span>
                </div>
                <ul className="text-xs text-slate-600 space-y-0.5">
                  {t.topics.map(([sub, topic]) => (
                    <li key={sub}>
                      <span className="font-bold text-[#1E7330]">{sub}:</span> {topic}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-2 lg:flex lg:shrink-0">
                <PdfButton file={t.paper} label="Question Paper" primary detail={`${batch.name} · ${t.label}`} />
                {t.key ? <PdfButton file={t.key} label={t.keyLabel ?? "Answer Key"} detail={`${batch.name} · ${t.label}`} /> : <span />}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default function StudyMaterialsPage() {
  const [tab, setTab] = useState<Tab>("papers");
  const [exam, setExam] = useState<"ALL" | "NEET" | "JEE">("ALL");
  const [subject, setSubject] = useState<"ALL" | Note["subject"]>("ALL");
  const [openBatch, setOpenBatch] = useState<string | null>(PAPER_BATCHES[0].id);
  /** Hash we last acted on; tab buttons update it so switching tabs does not scroll. */
  const lastHash = useRef("");
  const [pending, setPending] = useState<PendingPdf | null>(null);
  const [blocked, setBlocked] = useState<PendingPdf | null>(null);

  /**
   * Every PDF link carries data-pdf. The first time, ask for name + mobile (saved as a lead in
   * Admin → Leads); after that the PDF opens straight away and the open is added to that lead.
   */
  function onPdfClick(e: React.MouseEvent) {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-pdf]");
    if (!a) return;
    const item = { href: a.getAttribute("href") ?? "", detail: a.dataset.pdf ?? "", download: a.hasAttribute("download") };
    const saved = getSavedStudent();
    if (saved) {
      void sendQuickLead({ ...saved, source: "study-material", detail: item.detail });
      return; // let the link open normally
    }
    e.preventDefault();
    setPending(item);
  }

  function openPdf(item: PendingPdf) {
    if (item.download) {
      const a = document.createElement("a");
      a.href = item.href;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    // Opened inside the submit click, so popup blockers allow it; if one still blocks it, offer a link.
    const w = window.open(item.href, "_blank");
    if (w) w.opener = null;
    else setBlocked(item);
  }

  useEffect(() => {
    // "#papers" / "#notes" only pick the tab; there is no element with that id, so the
    // router would keep the previous page's scroll position (often the footer).
    // Always open the page at the top instead.
    const toTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior }));
    };
    lastHash.current = window.location.hash;
    const sync = () => {
      const hash = window.location.hash;
      if (hash === "#notes") setTab("notes");
      else if (hash === "#papers") setTab("papers");
      if (hash !== lastHash.current && (hash === "#notes" || hash === "#papers")) toTop();
      lastHash.current = hash;
    };
    sync();
    toTop();
    // Next <Link> hash navigation uses pushState, which fires no hashchange.
    const onClick = () => setTimeout(sync, 0);
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
      document.removeEventListener("click", onClick);
    };
  }, []);

  function switchTab(next: Tab) {
    setTab(next);
    lastHash.current = `#${next}`;
    history.replaceState(null, "", `#${next}`);
  }

  const batches = exam === "ALL" ? PAPER_BATCHES : PAPER_BATCHES.filter((b) => b.exam === exam);
  const notes = subject === "ALL" ? NOTES : NOTES.filter((n) => n.subject === subject);

  return (
    <>
      <PageHero
        crumb="Study Materials"
        eyebrow="Old Papers • Answer Keys • Notes"
        title="Study Materials & Past Papers"
        description="Original Hind Guru test papers with answer keys for every NEET and JEE batch, plus chapter-wise Class 11 notes. Free to read and download."
      />
      <div className="container-page py-10 sm:py-14 space-y-6" onClickCapture={onPdfClick}>
        {pending && (
          <StudentDialog
            title="Open study material"
            subtitle="Enter your name and mobile number once to read and download all papers and notes for free."
            onClose={() => setPending(null)}
          >
            <p className="mb-3 rounded-xl bg-[#ECF8EE] px-3 py-2 text-[11px] font-semibold text-[#1E7330]">{pending.detail}</p>
            <StudentDetailsForm
              submitLabel={pending.download ? "Download PDF" : "Open PDF"}
              onSubmit={(s) => {
                const item = pending;
                setPending(null);
                openPdf(item);
                void sendQuickLead({ ...s, source: "study-material", detail: item.detail });
              }}
            />
          </StudentDialog>
        )}
        {blocked && (
          <StudentDialog title="Your PDF is ready" onClose={() => setBlocked(null)}>
            <a
              href={blocked.href}
              target="_blank"
              rel="noopener"
              onClick={() => setBlocked(null)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#2E9E44] py-3 text-sm font-extrabold text-white hover:bg-[#1E7330]"
            >
              <FileText className="h-4 w-4" /> Open PDF
            </a>
          </StudentDialog>
        )}

        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Layers, n: TOTAL_TESTS, l: "Test papers" },
            { icon: ClipboardCheck, n: TOTAL_TESTS, l: "Answer keys" },
            { icon: BookOpen, n: NOTES.length, l: "Chapter notes" },
          ].map(({ icon: Icon, n, l }) => (
            <div key={l} className="glass-card rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row items-center sm:items-center gap-1.5 sm:gap-3 text-center sm:text-left">
              <div className="h-9 w-9 rounded-xl bg-[#ECF8EE] text-[#1E7330] flex items-center justify-center shrink-0">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-extrabold text-[#01202B] leading-none">{n}</div>
                <div className="text-[11px] sm:text-xs text-[#667085] mt-0.5">{l}</div>
              </div>
            </div>
          ))}
        </div>

        <div role="tablist" className="grid grid-cols-2 gap-1 rounded-full bg-slate-100 p-1 max-w-md">
          {(
            [
              ["papers", "Test Papers & Keys"],
              ["notes", "Class 11 Notes"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => switchTab(id)}
              className={`rounded-full py-2.5 text-xs sm:text-sm font-extrabold transition ${
                tab === id ? "bg-white text-[#1E7330] shadow-sm" : "text-slate-600 hover:text-[#1E7330]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "papers" ? (
          <div className="space-y-5">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {(["ALL", "NEET", "JEE"] as const).map((e) => (
                <Chip key={e} active={exam === e} onClick={() => setExam(e)}>
                  {e === "ALL" ? "All batches" : e === "JEE" ? "IIT-JEE" : "NEET"}
                </Chip>
              ))}
            </div>
            <div className="space-y-4">
              {batches.map((b) => (
                <BatchCard key={b.id} batch={b} open={openBatch === b.id} onToggle={() => setOpenBatch(openBatch === b.id ? null : b.id)} />
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {(["ALL", "Physics", "Chemistry", "Botany", "Zoology"] as const).map((s) => (
                <Chip key={s} active={subject === s} onClick={() => setSubject(s)}>
                  {s === "ALL" ? "All subjects" : s}
                </Chip>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {notes.map((n) => (
                <div key={n.id} className="glass-card glass-card-hover rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="h-11 w-11 rounded-2xl bg-[#ECF8EE] text-[#1E7330] flex items-center justify-center shrink-0">
                      <BookOpen className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${SUBJECT_TONE[n.subject]}`}>
                        Class 11 · {n.subject}
                      </span>
                      <h3 className="font-extrabold text-base text-[#01202B] mt-1.5">{n.title}</h3>
                      <p className="text-xs text-[#667085] mt-1">{n.detail}</p>
                      <p className="text-[11px] font-semibold text-slate-500 mt-2">{meta(n.file)}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={n.file.href}
                      data-pdf={`Class 11 notes · ${n.subject} · ${n.title} · Read`}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2E9E44] py-2.5 text-xs font-bold text-white hover:bg-[#1E7330] transition"
                    >
                      <FileText className="h-4 w-4 shrink-0" /> Read
                    </a>
                    <a
                      href={n.file.href}
                      data-pdf={`Class 11 notes · ${n.subject} · ${n.title} · Download`}
                      download
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#2E9E44] py-2.5 text-xs font-bold text-[#1E7330] hover:bg-[#2E9E44] hover:text-white transition"
                    >
                      <Download className="h-4 w-4 shrink-0" /> Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
