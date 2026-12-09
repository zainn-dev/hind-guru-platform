"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import type { Settings } from "../../lib/schemas";
import { adminFetch } from "./api";
import { Btn, Field, Notice, Panel, inputCls, useBusy } from "./ui";

export function SettingsTab({ settings, onSaved }: { settings: Settings; onSaved: (s: Settings) => void }) {
  const [form, setForm] = useState<Settings>(settings);
  const [newBatch, setNewBatch] = useState("");
  const save = useBusy();
  const set = (k: keyof Settings) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  function addBatch() {
    const b = newBatch.trim();
    if (b && !form.batches.includes(b)) setForm({ ...form, batches: [...form.batches, b] });
    setNewBatch("");
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await save.run(async () => onSaved(await adminFetch<Settings>("settings", { method: "PUT", body: form })), "Settings saved — the website is updated.");
      }}
      className="space-y-5"
    >
      <Panel title="HGST scholarship test">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="flex items-center gap-2 text-[13px] sm:col-span-2">
            <input type="checkbox" checked={form.hgstRegistrationOpen} onChange={(e) => setForm({ ...form, hgstRegistrationOpen: e.target.checked })} className="h-4 w-4 accent-[#2E9E44]" />
            Online registration open
          </label>
          <Field label="Exam date & time (India time)" hint="The home page shows a countdown to this moment.">
            <input type="datetime-local" className={inputCls} value={form.hgstExamDate ?? ""} onChange={set("hgstExamDate")} />
          </Field>
          <Field label="Last date to register"><input type="date" className={inputCls} value={form.hgstLastDate ?? ""} onChange={set("hgstLastDate")} /></Field>
          <Field label="Exam centre / venue (printed on admit card)"><input className={inputCls} value={form.hgstVenue ?? ""} onChange={set("hgstVenue")} /></Field>
          <Field label="Reporting time"><input className={inputCls} placeholder="e.g. 9:30 AM" value={form.hgstReportingTime ?? ""} onChange={set("hgstReportingTime")} /></Field>
          <Field label="Instructions on admit card" className="sm:col-span-2"><input className={inputCls} placeholder="e.g. Bring this admit card, a photo ID and a black ball-point pen." value={form.hgstNote ?? ""} onChange={set("hgstNote")} /></Field>
        </div>
      </Panel>

      <Panel title="Batches">
        <p className="mb-3 text-[13px] text-slate-600">Batch names used for students, tests and attendance.</p>
        <div className="mb-3 flex flex-wrap gap-2">
          {form.batches.map((b) => (
            <span key={b} className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-[#F8F8F8] py-1 pl-3 pr-1.5 text-[13px]">
              {b}
              <button type="button" aria-label={`Remove ${b}`} onClick={() => setForm({ ...form, batches: form.batches.filter((x) => x !== b) })} className="rounded-full p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700">
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
          {!form.batches.length && <span className="text-[13px] text-slate-500">No batches yet.</span>}
        </div>
        <div className="flex max-w-md gap-2">
          <input className={inputCls} placeholder="e.g. NEET 2027 — Morning" value={newBatch} onChange={(e) => setNewBatch(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addBatch(); } }} />
          <Btn variant="ghost" onClick={addBatch}>Add</Btn>
        </div>
      </Panel>

      <div className="flex flex-wrap items-center gap-3">
        <Btn type="submit" busy={save.busy}>Save settings</Btn>
        {save.error && <Notice tone="error">{save.error}</Notice>}
        {save.ok && <Notice tone="ok">{save.ok}</Notice>}
      </div>
    </form>
  );
}
