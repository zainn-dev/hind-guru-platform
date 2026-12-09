"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AlertTriangle, ArrowLeft, Download, MessageCircle, Phone } from "lucide-react";
import type { AttendanceRecord, Student, TestRecord } from "../../lib/schemas";
import { round1, studentReport, type StudentReport } from "../../lib/report";
import { telHref, waHref } from "../../lib/siteContent";
import { ScoreTrend } from "../portal/ScoreTrend";
import { downloadCsv, fmtDate, useCollection } from "./api";
import { Btn, Empty, Loading, Notice, Panel, Table, inputCls } from "./ui";

const LOW_ATTENDANCE = 75;
type SortKey = "roll" | "avg" | "attendance";

/** Indian mobile → number WhatsApp understands (adds 91 to 10-digit numbers). */
const waNumber = (p: string) => {
  const d = p.replace(/\D/g, "");
  return d.length === 10 ? `91${d}` : d;
};

function Tile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <dt className="text-[13px] text-slate-600">{label}</dt>
      <dd className="mt-1 text-[26px] font-semibold text-[#01202B]">{value}</dd>
      {note && <dd className="truncate text-[12px] text-slate-500">{note}</dd>}
    </div>
  );
}

function AttendanceCell({ pct }: { pct: number | null }) {
  if (pct === null) return <span className="text-slate-400">—</span>;
  if (pct < LOW_ATTENDANCE) {
    return (
      <span className="inline-flex items-center gap-1 font-medium text-rose-700">
        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> {pct}% <span className="text-[11px]">Low</span>
      </span>
    );
  }
  return <span>{pct}%</span>;
}

export function ReportsTab({ batches, focusStudent, onFocusHandled }: { batches: string[]; focusStudent?: string | null; onFocusHandled?: () => void }) {
  const students = useCollection<Student>("students");
  const tests = useCollection<TestRecord>("tests");
  const attendance = useCollection<AttendanceRecord>("attendance");
  const [batch, setBatch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("roll");
  const [q, setQ] = useState("");

  const loading = students.loading || tests.loading || attendance.loading;
  const error = students.error ?? tests.error ?? attendance.error;

  const allBatches = useMemo(
    () => Array.from(new Set([...students.items.map((s) => s.batch), ...batches])).sort(),
    [students.items, batches],
  );

  useEffect(() => {
    if (!batch && !students.loading && allBatches.length) {
      setBatch(allBatches.find((b) => students.items.some((s) => s.batch === b)) ?? allBatches[0]!);
    }
  }, [allBatches, batch, students.items, students.loading]);

  // "View report" from the Students tab.
  useEffect(() => {
    if (!focusStudent || loading) return;
    const s = students.items.find((x) => x.id === focusStudent);
    if (s) {
      setBatch(s.batch);
      setSelected(s.id);
    }
    onFocusHandled?.();
  }, [focusStudent, loading, students.items, onFocusHandled]);

  const reports = useMemo(() => {
    const list = students.items
      .filter((s) => s.batch === batch)
      .map((s) => ({ student: s, r: studentReport(s, tests.items, attendance.items) }));
    const n = (v: number | null) => (v === null ? -1 : v);
    return list.sort((a, b) =>
      sort === "avg"
        ? n(b.r.avgPct) - n(a.r.avgPct)
        : sort === "attendance"
          ? n(a.r.attPct) - n(b.r.attPct)
          : a.student.rollNo.localeCompare(b.student.rollNo, undefined, { numeric: true }),
    );
  }, [students.items, tests.items, attendance.items, batch, sort]);

  const visible = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? reports.filter(({ student }) => `${student.rollNo} ${student.name}`.toLowerCase().includes(s)) : reports;
  }, [reports, q]);

  if (error) return <Notice tone="error">{error}</Notice>;
  if (loading) return <Loading />;

  const current = selected ? reports.find((x) => x.student.id === selected) ?? null : null;
  if (current) return <StudentDetail student={current.student} r={current.r} onBack={() => setSelected(null)} />;

  const batchTests = tests.items.filter((t) => t.batch === batch);
  const batchDays = new Set(attendance.items.filter((a) => a.batch === batch).map((a) => a.date)).size;
  const withAvg = reports.filter((x) => x.r.avgPct !== null);
  const withAtt = reports.filter((x) => x.r.attPct !== null);
  const batchAvg = withAvg.length ? round1(withAvg.reduce((s, x) => s + x.r.avgPct!, 0) / withAvg.length) : null;
  const batchAtt = withAtt.length ? round1(withAtt.reduce((s, x) => s + x.r.attPct!, 0) / withAtt.length) : null;
  const lowCount = withAtt.filter((x) => x.r.attPct! < LOW_ATTENDANCE).length;

  function exportCsv() {
    downloadCsv(
      `report-${batch.replace(/\s+/g, "-")}.csv`,
      ["Roll no", "Name", "Parent mobile", "Tests taken", "Tests held", "Average %", "Latest test", "Latest %", "Latest rank", "Attendance %", "Days present", "Days absent"],
      reports.map(({ student: s, r }) => [
        s.rollNo,
        s.name,
        s.parentPhone,
        r.taken.length,
        r.rows.length,
        r.avgPct,
        r.latest?.name,
        r.latest?.pct,
        r.latest ? `${r.latest.rank}/${r.latest.of}` : "",
        r.attPct,
        r.presentCount,
        r.absentDates.length,
      ]),
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="text-[13px] font-medium text-[#01202B]" htmlFor="rep-batch">Batch</label>
        <select id="rep-batch" className={`${inputCls} sm:w-64`} value={batch} onChange={(e) => setBatch(e.target.value)}>
          {!allBatches.length && <option value="">No batches yet</option>}
          {allBatches.map((b) => <option key={b}>{b}</option>)}
        </select>
      </div>

      <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Tile label="Students" value={String(reports.length)} note={batch || "—"} />
        <Tile label="Tests held" value={String(batchTests.length)} note={batchTests.length ? `Latest: ${[...batchTests].sort((a, b) => b.date.localeCompare(a.date))[0]!.name}` : "None yet"} />
        <Tile label="Batch average" value={batchAvg === null ? "—" : `${batchAvg}%`} note="Average of each student's average" />
        <Tile label="Attendance" value={batchAtt === null ? "—" : `${batchAtt}%`} note={batchDays ? `${batchDays} class days · ${lowCount} below ${LOW_ATTENDANCE}%` : "Not marked yet"} />
      </dl>

      <Panel
        title={`Student report — ${batch || "no batch"}`}
        actions={reports.length ? <Btn variant="ghost" onClick={exportCsv}><Download className="h-4 w-4" /> Download Excel (CSV)</Btn> : undefined}
      >
        {!reports.length ? (
          <Empty>No students in this batch. Add students in the Students tab, then enter marks and attendance.</Empty>
        ) : (
          <>
            <div className="mb-4 flex flex-col gap-2 sm:flex-row">
              <input className={inputCls} placeholder="Search roll no or name…" value={q} onChange={(e) => setQ(e.target.value)} />
              <select aria-label="Sort by" className={`${inputCls} sm:w-60`} value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                <option value="roll">Sort: Roll number</option>
                <option value="avg">Sort: Highest average first</option>
                <option value="attendance">Sort: Lowest attendance first</option>
              </select>
            </div>
            <Table head={["Roll no", "Name", "Tests", "Average", "Latest test", "Latest rank", "Attendance", "Absent", ""]} minWidth={820}>
              {visible.map(({ student: s, r }) => (
                <tr key={s.id} className="cursor-pointer border-b border-slate-100 last:border-0 hover:bg-[#F8F8F8]" onClick={() => setSelected(s.id)}>
                  <td className="py-2.5 pr-3 font-medium">{s.rollNo}</td>
                  <td className="py-2.5 pr-3">
                    {s.name}
                    {!s.active && <span className="ml-1.5 text-[11px] text-slate-500">(disabled)</span>}
                  </td>
                  <td className="py-2.5 pr-3 tabular-nums">{r.taken.length} / {r.rows.length}</td>
                  <td className="py-2.5 pr-3 font-semibold tabular-nums">{r.avgPct === null ? "—" : `${r.avgPct}%`}</td>
                  <td className="py-2.5 pr-3 tabular-nums">{r.latest ? `${r.latest.pct}%` : "—"}</td>
                  <td className="py-2.5 pr-3 tabular-nums">{r.latest ? `${r.latest.rank} / ${r.latest.of}` : "—"}</td>
                  <td className="py-2.5 pr-3 tabular-nums"><AttendanceCell pct={r.attPct} /></td>
                  <td className="py-2.5 pr-3 tabular-nums">{r.days.length ? r.absentDates.length : "—"}</td>
                  <td className="py-2.5 text-right">
                    <button type="button" className="text-[12.5px] font-medium text-[#1E7330] underline" onClick={(e) => { e.stopPropagation(); setSelected(s.id); }}>
                      View report
                    </button>
                  </td>
                </tr>
              ))}
            </Table>
            {!visible.length && <p className="py-4 text-center text-sm text-slate-500">No students match.</p>}
          </>
        )}
      </Panel>
    </div>
  );
}

function StudentDetail({ student: s, r, onBack }: { student: Student; r: StudentReport; onBack: () => void }) {
  const parent = s.parentPhone || s.phone || "";
  const message = [
    `Dear ${s.parentName || "Parent"},`,
    `Progress report of ${s.name} (Roll no. ${s.rollNo}, ${s.batch}) — The Hind Guru Academy:`,
    r.latest ? `• Latest test: ${r.latest.name} — ${r.latest.marks}/${r.latest.max} (${r.latest.pct}%), rank ${r.latest.rank} of ${r.latest.of}` : "• No tests taken yet",
    r.avgPct !== null ? `• Average score: ${r.avgPct}% across ${r.taken.length} test${r.taken.length > 1 ? "s" : ""}` : "",
    r.attPct !== null ? `• Attendance: ${r.attPct}% (${r.presentCount} of ${r.days.length} days)` : "",
    "Full report: thehindguru.com/login",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="space-y-5">
      <Btn variant="ghost" onClick={onBack}><ArrowLeft className="h-4 w-4" /> Back to batch report</Btn>

      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="text-xl font-semibold text-[#01202B]">{s.name}</h2>
          <p className="mt-0.5 text-[13px] text-slate-600">
            Roll no. {s.rollNo} · {s.batch}
            {s.parentName && ` · Parent: ${s.parentName}`}
            {parent && ` · ${parent}`}
          </p>
        </div>
        {parent && (
          <div className="flex flex-wrap gap-2">
            <a href={waHref(waNumber(parent), message)} target="_blank" rel="noreferrer" className="btn-primary !py-2 text-[13px]">
              <MessageCircle className="h-4 w-4" /> Send report on WhatsApp
            </a>
            <a href={telHref(parent)} className="btn-secondary !py-2 text-[13px]">
              <Phone className="h-4 w-4" /> Call parent
            </a>
          </div>
        )}
      </div>

      <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Tile label="Attendance" value={r.attPct === null ? "—" : `${r.attPct}%`} note={r.days.length ? `${r.presentCount} of ${r.days.length} class days` : "Not marked yet"} />
        <Tile label="Tests taken" value={String(r.taken.length)} note={`${r.rows.length} held for the batch`} />
        <Tile label="Average score" value={r.avgPct === null ? "—" : `${r.avgPct}%`} />
        <Tile label="Latest rank" value={r.latest ? `${r.latest.rank} / ${r.latest.of}` : "—"} note={r.latest?.name ?? "After the first test"} />
      </dl>

      <Panel title="Test performance">
        {r.taken.length === 0 ? (
          <Empty>No marks entered for this student yet.</Empty>
        ) : (
          <ScoreTrend points={r.trend} youLabel="Student" />
        )}
        {r.rows.length > 0 && (
          <div className="mt-5">
            <Table head={["Test", "Date", "Marks", "Score", "Rank", "Batch avg", "Highest"]} minWidth={600}>
              {[...r.rows].reverse().map((t) => (
                <tr key={t.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-2.5 pr-3 font-medium">{t.name}</td>
                  <td className="whitespace-nowrap py-2.5 pr-3 text-slate-600">{fmtDate(t.date)}</td>
                  <td className="py-2.5 pr-3 tabular-nums">{t.marks === undefined ? <span className="text-rose-700">Not taken</span> : `${t.marks} / ${t.max}`}</td>
                  <td className="py-2.5 pr-3 font-semibold tabular-nums">{t.pct === null ? "—" : `${t.pct}%`}</td>
                  <td className="py-2.5 pr-3 tabular-nums">{t.rank === null ? "—" : `${t.rank} / ${t.of}`}</td>
                  <td className="py-2.5 pr-3 tabular-nums text-slate-600">{t.of ? `${t.avgPct}%` : "—"}</td>
                  <td className="py-2.5 tabular-nums text-slate-600">{t.highest ?? "—"}</td>
                </tr>
              ))}
            </Table>
          </div>
        )}
      </Panel>

      <Panel title="Attendance">
        {r.days.length === 0 ? (
          <Empty>Attendance has not been marked for this student&apos;s batch since they joined.</Empty>
        ) : (
          <>
            <p className="mb-3 text-[13px] text-slate-600">
              {r.absentDates.length === 0
                ? "Present on every class day."
                : `Absent on ${r.absentDates.length} day${r.absentDates.length > 1 ? "s" : ""}: ${r.absentDates.map((d) => fmtDate(d.date)).join(", ")}.`}
            </p>
            <ul className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-[repeat(14,minmax(0,1fr))]">
              {r.days.slice(0, 56).map((d) => (
                <li
                  key={d.date}
                  title={`${fmtDate(d.date)} — ${d.present ? "Present" : "Absent"}`}
                  className={`rounded-lg border px-1 py-1.5 text-center ${d.present ? "border-[#BFE5C8] bg-[#ECF8EE] text-[#1E7330]" : "border-rose-200 bg-rose-50 text-rose-700"}`}
                >
                  <div className="text-[11px] text-slate-600">{new Date(d.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</div>
                  <div className="text-[13px] font-semibold">{d.present ? "P" : "A"}</div>
                </li>
              ))}
            </ul>
          </>
        )}
      </Panel>
    </div>
  );
}
