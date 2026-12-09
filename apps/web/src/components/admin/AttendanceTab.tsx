"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { AttendanceRecord, Student } from "../../lib/schemas";
import { fmtDate, todayIso, useCollection } from "./api";
import { Btn, Empty, Field, Loading, Notice, Panel, Table, inputCls, useBusy } from "./ui";

export function AttendanceTab({ batches }: { batches: string[] }) {
  const records = useCollection<AttendanceRecord>("attendance");
  const students = useCollection<Student>("students");
  const [batch, setBatch] = useState(batches[0] ?? "");
  const [date, setDate] = useState(todayIso());
  const [absent, setAbsent] = useState<Set<string>>(new Set());
  const save = useBusy();

  const allBatches = useMemo(() => Array.from(new Set([...batches, ...students.items.map((s) => s.batch)])).sort(), [batches, students.items]);
  const roster = useMemo(
    () => students.items.filter((s) => s.batch === batch && s.active).sort((a, b) => a.rollNo.localeCompare(b.rollNo, undefined, { numeric: true })),
    [students.items, batch],
  );
  const existing = records.items.find((r) => r.batch === batch && r.date === date);

  useEffect(() => {
    setAbsent(new Set(existing?.absent ?? []));
    save.setOk(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [batch, date, existing?.id, existing?.updatedAt]);

  const toggle = (id: string) =>
    setAbsent((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const history = records.items.filter((r) => r.batch === batch).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 15);

  return (
    <div className="space-y-5">
      <Panel title="Mark attendance">
        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Field label="Batch">
            <select className={inputCls} value={batch} onChange={(e) => setBatch(e.target.value)}>
              <option value="">Choose…</option>
              {allBatches.map((b) => <option key={b}>{b}</option>)}
            </select>
          </Field>
          <Field label="Date"><input type="date" className={inputCls} value={date} max={todayIso()} onChange={(e) => setDate(e.target.value)} /></Field>
          <div className="flex items-end text-[13px] text-slate-600">
            {existing ? `Already marked — editing ${fmtDate(existing.date)}.` : "Everyone starts as present; tick only the absentees."}
          </div>
        </div>

        {students.loading ? (
          <Loading />
        ) : !batch ? (
          <Empty>Choose a batch.</Empty>
        ) : !roster.length ? (
          <Empty>No active students in {batch}.</Empty>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {roster.map((s) => {
                const isAbsent = absent.has(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={isAbsent}
                    onClick={() => toggle(s.id)}
                    className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-left text-[13px] transition ${
                      isAbsent ? "border-rose-300 bg-rose-50" : "border-[#BFE5C8] bg-[#ECF8EE]"
                    }`}
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[13px] font-semibold text-white ${isAbsent ? "bg-rose-600" : "bg-[#2E9E44]"}`}>
                      {isAbsent ? "A" : "P"}
                    </span>
                    <span className="w-16 shrink-0 font-medium">{s.rollNo}</span>
                    <span className="truncate text-slate-700">{s.name}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Btn busy={save.busy} onClick={() => save.run(() => records.create({ batch, date, absent: Array.from(absent) }), `Saved: ${roster.length - absent.size} present, ${absent.size} absent.`)}>
                Save attendance
              </Btn>
              <span className="text-[13px] text-slate-600">{roster.length - absent.size} present · {absent.size} absent</span>
              {save.error && <Notice tone="error">{save.error}</Notice>}
              {save.ok && <Notice tone="ok">{save.ok}</Notice>}
            </div>
          </>
        )}
      </Panel>

      {batch && history.length > 0 && (
        <Panel title={`Recent days — ${batch}`}>
          <Table head={["Date", "Present", "Absent", "Absentees"]} minWidth={560}>
            {history.map((r) => (
              <tr key={r.id} className="cursor-pointer border-b border-slate-100 last:border-0 hover:bg-slate-50" onClick={() => setDate(r.date)}>
                <td className="whitespace-nowrap py-2.5 pr-3">{fmtDate(r.date)}</td>
                <td className="py-2.5 pr-3 tabular-nums">{Math.max(0, roster.length - r.absent.length)}</td>
                <td className="py-2.5 pr-3 tabular-nums">{r.absent.length}</td>
                <td className="py-2.5 text-slate-600">
                  {r.absent.map((id) => students.items.find((s) => s.id === id)?.rollNo ?? "removed").join(", ") || "—"}
                </td>
              </tr>
            ))}
          </Table>
        </Panel>
      )}
    </div>
  );
}
