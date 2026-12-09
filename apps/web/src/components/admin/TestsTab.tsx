"use client";

import React, { useMemo, useState } from "react";
import { ClipboardPaste, Pencil, Trash2 } from "lucide-react";
import type { Student, TestRecord } from "../../lib/schemas";
import { fmtDate, todayIso, useCollection } from "./api";
import { Btn, Empty, Field, Loading, Notice, Panel, Table, inputCls, useBusy } from "./ui";

type Draft = { name: string; date: string; batch: string; maxMarks: string; marks: Record<string, string> };

export function TestsTab({ batches }: { batches: string[] }) {
  const tests = useCollection<TestRecord>("tests");
  const students = useCollection<Student>("students");
  const [draft, setDraft] = useState<Draft>({ name: "", date: todayIso(), batch: batches[0] ?? "", maxMarks: "720", marks: {} });
  const [editing, setEditing] = useState<string | null>(null);
  const [paste, setPaste] = useState("");
  const save = useBusy();

  const allBatches = useMemo(() => Array.from(new Set([...batches, ...students.items.map((s) => s.batch)])).sort(), [batches, students.items]);
  const roster = useMemo(
    () => students.items.filter((s) => s.batch === draft.batch).sort((a, b) => a.rollNo.localeCompare(b.rollNo, undefined, { numeric: true })),
    [students.items, draft.batch],
  );

  function applyPaste() {
    const byRoll = new Map(roster.map((s) => [s.rollNo, s.id]));
    const marks = { ...draft.marks };
    const missing: string[] = [];
    for (const line of paste.split(/\r?\n/)) {
      const [roll, m] = line.split(/\t|,/).map((c) => c.trim());
      if (!roll || m === undefined || m === "") continue;
      const id = byRoll.get(roll.toUpperCase());
      if (id) marks[id] = m;
      else if (!/^roll/i.test(roll)) missing.push(roll);
    }
    setDraft((d) => ({ ...d, marks }));
    setPaste("");
    save.setError(missing.length ? `Not in ${draft.batch}: ${missing.slice(0, 8).join(", ")}` : null);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const scores: Record<string, number> = {};
    for (const [id, v] of Object.entries(draft.marks)) if (v.trim() !== "" && !Number.isNaN(Number(v))) scores[id] = Number(v);
    const body = { name: draft.name, date: draft.date, batch: draft.batch, maxMarks: Number(draft.maxMarks), scores };
    const ok = await save.run(() => (editing ? tests.update(editing, body) : tests.create(body)), `Saved — ${Object.keys(scores).length} marks. Students see them in their portal now.`);
    if (ok) {
      setEditing(null);
      setDraft((d) => ({ ...d, name: "", marks: {} }));
    }
  }

  return (
    <div className="space-y-5">
      <Panel title={editing ? "Edit test marks" : "Add a test"}>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Field label="Test name *"><input required className={inputCls} placeholder="e.g. Weekly Test 12 — Biology" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></Field>
            <Field label="Date *"><input type="date" required className={inputCls} value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} /></Field>
            <Field label="Batch *">
              <select required className={inputCls} value={draft.batch} onChange={(e) => setDraft({ ...draft, batch: e.target.value, marks: {} })}>
                <option value="">Choose…</option>
                {allBatches.map((b) => <option key={b}>{b}</option>)}
              </select>
            </Field>
            <Field label="Maximum marks *"><input type="number" min={1} required className={inputCls} value={draft.maxMarks} onChange={(e) => setDraft({ ...draft, maxMarks: e.target.value })} /></Field>
          </div>

          {draft.batch && (
            <div className="rounded-xl bg-[#F8F8F8] p-4">
              <div className="mb-3 flex flex-wrap items-end gap-2">
                <Field label="Paste marks from Excel (Roll no · Marks)" className="min-w-[240px] flex-1">
                  <textarea rows={2} className={`${inputCls} font-mono text-[12.5px]`} value={paste} onChange={(e) => setPaste(e.target.value)} placeholder={"HG101\t612\nHG102\t540"} />
                </Field>
                <Btn variant="ghost" disabled={!paste.trim()} onClick={applyPaste}><ClipboardPaste className="h-4 w-4" /> Fill marks</Btn>
              </div>
              {roster.length === 0 ? (
                <Empty>No students in {draft.batch} yet — add them in the Students tab.</Empty>
              ) : (
                <div className="grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
                  {roster.map((s) => (
                    <label key={s.id} className="flex items-center gap-2 text-[13px]">
                      <span className="w-20 shrink-0 font-medium">{s.rollNo}</span>
                      <span className="min-w-0 flex-1 truncate text-slate-600">{s.name}</span>
                      <input
                        type="number"
                        step="any"
                        aria-label={`Marks for ${s.name}`}
                        placeholder="—"
                        className={`${inputCls} !w-24 !py-1 text-right`}
                        value={draft.marks[s.id] ?? ""}
                        onChange={(e) => setDraft({ ...draft, marks: { ...draft.marks, [s.id]: e.target.value } })}
                      />
                    </label>
                  ))}
                </div>
              )}
              <p className="mt-2 text-[12px] text-slate-500">Leave blank for students who did not take the test.</p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <Btn type="submit" busy={save.busy}>{editing ? "Save marks" : "Save test"}</Btn>
            {editing && <Btn variant="ghost" onClick={() => { setEditing(null); setDraft((d) => ({ ...d, name: "", marks: {} })); }}>Cancel</Btn>}
            {save.error && <Notice tone="error">{save.error}</Notice>}
            {save.ok && <Notice tone="ok">{save.ok}</Notice>}
          </div>
        </form>
      </Panel>

      <Panel title={`Tests (${tests.items.length})`}>
        {tests.loading ? (
          <Loading />
        ) : !tests.items.length ? (
          <Empty>Tests you add appear here and in each student&apos;s portal.</Empty>
        ) : (
          <Table head={["Date", "Test", "Batch", "Marks entered", "Average", "Highest", ""]} minWidth={720}>
            {[...tests.items].sort((a, b) => b.date.localeCompare(a.date)).map((t) => {
              const v = Object.values(t.scores);
              return (
                <tr key={t.id} className="border-b border-slate-100 last:border-0">
                  <td className="whitespace-nowrap py-2.5 pr-3 text-slate-600">{fmtDate(t.date)}</td>
                  <td className="py-2.5 pr-3 font-medium">{t.name}</td>
                  <td className="py-2.5 pr-3 text-slate-600">{t.batch}</td>
                  <td className="py-2.5 pr-3 tabular-nums">{v.length}</td>
                  <td className="py-2.5 pr-3 tabular-nums">{v.length ? `${Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10} / ${t.maxMarks}` : "—"}</td>
                  <td className="py-2.5 pr-3 tabular-nums">{v.length ? Math.max(...v) : "—"}</td>
                  <td className="whitespace-nowrap py-2.5 text-right">
                    <button type="button" aria-label={`Edit ${t.name}`} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100" onClick={() => {
                      setEditing(t.id);
                      setDraft({ name: t.name, date: t.date, batch: t.batch, maxMarks: String(t.maxMarks), marks: Object.fromEntries(Object.entries(t.scores).map(([k, n]) => [k, String(n)])) });
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}><Pencil className="h-4 w-4" /></button>
                    <button type="button" aria-label={`Delete ${t.name}`} className="rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" onClick={() => confirm(`Delete "${t.name}" and its marks?`) && tests.remove(t.id)}>
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </Table>
        )}
      </Panel>
    </div>
  );
}
