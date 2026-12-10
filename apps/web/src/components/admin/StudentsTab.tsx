"use client";

import React, { useMemo, useState } from "react";
import { BarChart3, Pencil, Trash2, Upload } from "lucide-react";
import type { Student } from "../../lib/schemas";
import { useCollection } from "./api";
import { Btn, Empty, Field, Loading, Notice, Panel, Table, inputCls, useBusy } from "./ui";

type Row = Student & { pinSet?: boolean };
type Form = { rollNo: string; name: string; batch: string; phone: string; parentName: string; parentPhone: string; googleEmails: string; pin: string; active: boolean };
const EMPTY: Form = { rollNo: "", name: "", batch: "", phone: "", parentName: "", parentPhone: "", googleEmails: "", pin: "", active: true };

export function StudentsTab({ batches, onReport }: { batches: string[]; onReport?: (studentId: string) => void }) {
  const students = useCollection<Row>("students");
  const [form, setForm] = useState<Form>(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [batchFilter, setBatchFilter] = useState("all");
  const [q, setQ] = useState("");
  const [bulk, setBulk] = useState("");
  const [showBulk, setShowBulk] = useState(false);
  const save = useBusy();
  const imp = useBusy();

  const allBatches = useMemo(() => Array.from(new Set([...batches, ...students.items.map((s) => s.batch)])).sort(), [batches, students.items]);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return students.items
      .filter((x) => (batchFilter === "all" || x.batch === batchFilter) && (!s || `${x.rollNo} ${x.name} ${x.parentName ?? ""} ${x.phone ?? ""} ${x.parentPhone ?? ""}`.toLowerCase().includes(s)))
      .sort((a, b) => a.rollNo.localeCompare(b.rollNo, undefined, { numeric: true }));
  }, [students.items, batchFilter, q]);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await save.run(
      () => (editing ? students.update(editing, form) : students.create(form)),
      editing ? "Student updated." : `Student added. Share roll no. ${form.rollNo.toUpperCase()} and the PIN with the family.`,
    );
    if (ok) {
      setForm({ ...EMPTY, batch: form.batch });
      setEditing(null);
    }
  }

  async function importRows() {
    const lines = bulk.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const errors: string[] = [];
    let added = 0;
    await imp.run(async () => {
      for (const line of lines) {
        const [rollNo = "", name = "", batch = "", parentPhone = "", pin = ""] = line.split(/\t|,/).map((c) => c.trim());
        if (/^roll/i.test(rollNo)) continue;
        try {
          await students.create({ rollNo, name, batch, parentPhone, pin, active: true });
          added++;
        } catch (err) {
          errors.push(`${rollNo || line}: ${(err as Error).message}`);
        }
      }
      if (errors.length) throw new Error(`${added} added. Problems — ${errors.slice(0, 5).join(" · ")}${errors.length > 5 ? " …" : ""}`);
    }, `${lines.length} students added.`);
    if (!errors.length) setBulk("");
  }

  return (
    <div className="space-y-5">
      <Panel
        title={editing ? "Edit student" : "Add a student"}
        actions={<Btn variant="ghost" onClick={() => setShowBulk((v) => !v)}><Upload className="h-4 w-4" /> Paste from Excel</Btn>}
      >
        {showBulk && (
          <div className="mb-5 space-y-2 rounded-xl bg-[#F8F8F8] p-4">
            <p className="text-[13px] text-slate-600">
              Copy columns from Excel in this order and paste below — one student per line:
              <b> Roll no · Name · Batch · Parent mobile · PIN</b>
            </p>
            <textarea rows={5} className={`${inputCls} font-mono text-[12.5px]`} value={bulk} onChange={(e) => setBulk(e.target.value)} placeholder={"HG101\tAyesha Khan\tNEET 2027 A\t9876543210\t4821"} />
            {imp.error && <Notice tone="error">{imp.error}</Notice>}
            {imp.ok && <Notice tone="ok">{imp.ok}</Notice>}
            <Btn busy={imp.busy} disabled={!bulk.trim()} onClick={importRows}>Import students</Btn>
          </div>
        )}

        <form onSubmit={submit} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Roll number *"><input required className={`${inputCls} uppercase`} value={form.rollNo} onChange={set("rollNo")} /></Field>
          <Field label="Student name *"><input required className={inputCls} value={form.name} onChange={set("name")} /></Field>
          <Field label="Batch *" hint={batches.length ? undefined : "Add batch names in Settings to pick from a list."}>
            <input required list="hg-batches" className={inputCls} value={form.batch} onChange={set("batch")} />
          </Field>
          <Field label={editing ? "New PIN (leave blank to keep)" : "PIN * (4–8 digits)"}>
            <input inputMode="numeric" pattern="\d{4,8}" required={!editing} className={inputCls} value={form.pin} onChange={set("pin")} />
          </Field>
          <Field label="Student mobile"><input className={inputCls} value={form.phone} onChange={set("phone")} /></Field>
          <Field label="Parent name"><input className={inputCls} value={form.parentName} onChange={set("parentName")} /></Field>
          <Field label="Parent mobile"><input className={inputCls} value={form.parentPhone} onChange={set("parentPhone")} /></Field>
          <Field label="Google emails (optional)" hint="Student / parent Gmail for “Continue with Google”. Separate with commas.">
            <input type="text" inputMode="email" className={inputCls} placeholder="name@gmail.com" value={form.googleEmails} onChange={set("googleEmails")} />
          </Field>
          <label className="flex items-center gap-2 self-end pb-2 text-[13px]">
            <input type="checkbox" checked={form.active} onChange={set("active")} className="h-4 w-4 accent-[#2E9E44]" /> Active (can log in)
          </label>
          <datalist id="hg-batches">{allBatches.map((b) => <option key={b} value={b} />)}</datalist>
          <div className="flex flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-4">
            <Btn type="submit" busy={save.busy}>{editing ? "Save changes" : "Add student"}</Btn>
            {editing && <Btn variant="ghost" onClick={() => { setEditing(null); setForm(EMPTY); }}>Cancel</Btn>}
            {save.error && <Notice tone="error">{save.error}</Notice>}
            {save.ok && <Notice tone="ok">{save.ok}</Notice>}
          </div>
        </form>
      </Panel>

      <Panel title={`Students (${students.items.length})`}>
        <div className="mb-4 flex flex-col gap-2 sm:flex-row">
          <input className={inputCls} placeholder="Search roll no, name, mobile…" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className={`${inputCls} sm:w-56`} value={batchFilter} onChange={(e) => setBatchFilter(e.target.value)}>
            <option value="all">All batches</option>
            {allBatches.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        {students.error && <Notice tone="error">{students.error}</Notice>}
        {students.loading ? (
          <Loading />
        ) : !list.length ? (
          <Empty>{students.items.length ? "No students match." : "Add students here; they log in at /login with roll number + PIN."}</Empty>
        ) : (
          <Table head={["Roll no", "Name", "Batch", "Parent", "Login", ""]} minWidth={720}>
            {list.map((s) => (
              <tr key={s.id} className="border-b border-slate-100 last:border-0">
                <td className="py-2.5 pr-3 font-medium">{s.rollNo}</td>
                <td className="py-2.5 pr-3">{s.name}<div className="text-[12px] text-slate-500">{s.phone}</div></td>
                <td className="py-2.5 pr-3 text-slate-600">{s.batch}</td>
                <td className="py-2.5 pr-3 text-slate-600">{s.parentName}<div className="text-[12px] text-slate-500">{s.parentPhone}</div></td>
                <td className="py-2.5 pr-3 text-[12.5px]">{!s.active ? "Disabled" : s.pinSet ? "PIN set" : "No PIN"}</td>
                <td className="whitespace-nowrap py-2.5 text-right">
                  {onReport && (
                    <button type="button" aria-label={`Report of ${s.name}`} title="Marks & attendance report" className="rounded-md p-1.5 text-[#1E7330] hover:bg-[#ECF8EE]" onClick={() => onReport(s.id)}>
                      <BarChart3 className="h-4 w-4" />
                    </button>
                  )}
                  <button type="button" aria-label={`Edit ${s.name}`} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100" onClick={() => {
                    setEditing(s.id);
                    setForm({ rollNo: s.rollNo, name: s.name, batch: s.batch, phone: s.phone ?? "", parentName: s.parentName ?? "", parentPhone: s.parentPhone ?? "", googleEmails: (s.googleEmails ?? []).join(", "), pin: "", active: s.active });
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}><Pencil className="h-4 w-4" /></button>
                  <button type="button" aria-label={`Delete ${s.name}`} className="rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600" onClick={() => confirm(`Delete ${s.name} (${s.rollNo})? Their marks stay in old tests.`) && students.remove(s.id)}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Panel>
    </div>
  );
}
