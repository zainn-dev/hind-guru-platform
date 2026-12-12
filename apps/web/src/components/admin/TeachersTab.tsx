"use client";

import React, { useState } from "react";
import { BellOff, BellRing, Copy, KeyRound, Pencil, Plus, Trash2, UserCheck, UserX } from "lucide-react";
import type { Teacher } from "../../lib/schemas";
import { useSiteContent } from "../SiteContentProvider";
import { useCollection } from "./api";
import { Btn, Empty, Field, Loading, Notice, Panel, inputCls } from "./ui";

/** Admin → Teacher logins: one login per faculty member for /teacher (their own Guru Connect inbox + email alerts). */

type Draft = { id?: string; facultyId: string; name: string; email: string; password: string; active: boolean; notify: boolean };
const EMPTY: Draft = { facultyId: "", name: "", email: "", password: "", active: true, notify: true };

function makePassword() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const a = new Uint32Array(10);
  crypto.getRandomValues(a);
  return Array.from(a, (n) => chars[n % chars.length]).join("");
}

export function TeachersTab({ emailOn }: { emailOn: boolean }) {
  const teachers = useCollection<Teacher>("teachers");
  const { faculty } = useSiteContent();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [done, setDone] = useState<{ email: string; password: string } | null>(null);

  const used = new Set(teachers.items.map((t) => t.facultyId));
  const facultyName = (id: string) => faculty.find((f) => f.id === id)?.name ?? id;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!draft) return;
    setBusy(true);
    setErr(null);
    const body = { facultyId: draft.facultyId, name: draft.name, email: draft.email, password: draft.password, active: draft.active, notify: draft.notify };
    try {
      if (draft.id) await teachers.update(draft.id, body);
      else await teachers.create(body);
      setDone(draft.password ? { email: draft.email.trim().toLowerCase(), password: draft.password } : null);
      setDraft(null);
    } catch (e2) {
      setErr((e2 as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function quickUpdate(t: Teacher, patch: Partial<Draft>) {
    setErr(null);
    try {
      await teachers.update(t.id, { facultyId: t.facultyId, name: t.name, email: t.email, active: t.active, notify: t.notify, ...patch });
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  return (
    <div className="space-y-5">
      {!emailOn && (
        <Notice>
          <b>Email alerts are off.</b> To email teachers when a student writes, add <b>SMTP_USER</b> (your Gmail) and <b>SMTP_PASS</b> (a Google App
          Password) in Vercel → Settings → Environment Variables, then redeploy. Teachers can still log in and reply without it.
        </Notice>
      )}
      {done && (
        <Notice tone="ok">
          Saved. Send these to the teacher — login at <b>{typeof window !== "undefined" ? window.location.origin : ""}/teacher</b>
          <span className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[12.5px]">
            <span className="rounded-md bg-white px-2 py-1">{done.email}</span>
            <span className="rounded-md bg-white px-2 py-1">{done.password}</span>
            <button
              type="button"
              onClick={() =>
                void navigator.clipboard.writeText(`Guru Connect teacher login\n${window.location.origin}/teacher\nEmail: ${done.email}\nPassword: ${done.password}`)
              }
              className="inline-flex items-center gap-1 rounded-md border border-[#BFE5C8] bg-white px-2 py-1 font-sans font-semibold hover:bg-[#ECF8EE]"
            >
              <Copy className="h-3.5 w-3.5" /> Copy
            </button>
          </span>
        </Notice>
      )}
      {err && <Notice tone="error">{err}</Notice>}

      {draft && (
        <Panel title={draft.id ? "Edit teacher login" : "New teacher login"}>
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <Field label="Faculty member">
              <select
                required
                value={draft.facultyId}
                onChange={(e) => {
                  const f = faculty.find((x) => x.id === e.target.value);
                  setDraft({ ...draft, facultyId: e.target.value, name: draft.name || f?.name || "" });
                }}
                className={inputCls}
              >
                <option value="">Choose…</option>
                {faculty.map((f) => (
                  <option key={f.id} value={f.id} disabled={used.has(f.id) && f.id !== teachers.items.find((t) => t.id === draft.id)?.facultyId}>
                    {f.name}
                    {f.subject ? ` — ${f.subject}` : ""}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Name shown in the inbox">
              <input required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} className={inputCls} maxLength={80} />
            </Field>
            <Field label="Login email" hint="Email alerts go here too.">
              <input required type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} className={inputCls} maxLength={120} />
            </Field>
            <Field label={draft.id ? "New password (leave empty to keep)" : "Password"} hint="At least 6 characters.">
              <span className="flex gap-2">
                <input
                  value={draft.password}
                  onChange={(e) => setDraft({ ...draft, password: e.target.value })}
                  className={`${inputCls} font-mono`}
                  minLength={6}
                  maxLength={100}
                  required={!draft.id}
                  autoComplete="new-password"
                />
                <Btn variant="ghost" onClick={() => setDraft({ ...draft, password: makePassword() })}>
                  <KeyRound className="h-4 w-4" /> Generate
                </Btn>
              </span>
            </Field>
            <label className="flex items-center gap-2 text-[13.5px] text-[#01202B]">
              <input type="checkbox" checked={draft.notify} onChange={(e) => setDraft({ ...draft, notify: e.target.checked })} className="h-4 w-4 accent-[#2E9E44]" />
              Email this teacher when a student writes
            </label>
            <label className="flex items-center gap-2 text-[13.5px] text-[#01202B]">
              <input type="checkbox" checked={draft.active} onChange={(e) => setDraft({ ...draft, active: e.target.checked })} className="h-4 w-4 accent-[#2E9E44]" />
              Login active
            </label>
            <div className="flex gap-2 sm:col-span-2">
              <Btn type="submit" busy={busy}>
                Save login
              </Btn>
              <Btn variant="ghost" onClick={() => setDraft(null)}>
                Cancel
              </Btn>
            </div>
          </form>
        </Panel>
      )}

      <Panel
        title={`Teacher logins (${teachers.items.length})`}
        actions={
          !draft && (
            <Btn
              onClick={() => {
                setDone(null);
                setDraft({ ...EMPTY, password: makePassword() });
              }}
            >
              <Plus className="h-4 w-4" /> Add teacher login
            </Btn>
          )
        }
      >
        <p className="-mt-2 mb-4 text-[13px] text-slate-600">
          Each teacher logs in at <b>/teacher</b> with their email and password, sees only the Guru Connect chats sent to them, and replies there.
          Student phone numbers stay hidden from teachers.
        </p>
        {teachers.loading ? (
          <Loading />
        ) : !teachers.items.length ? (
          <Empty>No teacher logins yet. Click “Add teacher login” to create one.</Empty>
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {teachers.items.map((t) => {
              const f = faculty.find((x) => x.id === t.facultyId);
              return (
                <li key={t.id} className="flex gap-3 rounded-2xl border border-slate-200 p-4">
                  {f?.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={f.imageUrl} alt="" className="h-12 w-12 shrink-0 rounded-xl bg-slate-100 object-cover object-top" />
                  ) : (
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#ECF8EE] font-bold text-[#1E7330]">{t.name[0]}</span>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold text-[#01202B]">{t.name}</div>
                    <div className="truncate text-[12.5px] text-slate-500">{t.email}</div>
                    <div className="truncate text-[12px] text-slate-400">Profile: {facultyName(t.facultyId)}</div>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[11.5px] font-semibold">
                      <button
                        type="button"
                        onClick={() => void quickUpdate(t, { active: !t.active })}
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 ${t.active ? "border-[#BFE5C8] bg-[#ECF8EE] text-[#1E7330]" : "border-slate-200 bg-slate-100 text-slate-500"}`}
                      >
                        {t.active ? <UserCheck className="h-3.5 w-3.5" /> : <UserX className="h-3.5 w-3.5" />} {t.active ? "Active" : "Disabled"}
                      </button>
                      <button
                        type="button"
                        onClick={() => void quickUpdate(t, { notify: !t.notify })}
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 ${t.notify ? "border-sky-200 bg-sky-50 text-sky-800" : "border-slate-200 bg-slate-100 text-slate-500"}`}
                      >
                        {t.notify ? <BellRing className="h-3.5 w-3.5" /> : <BellOff className="h-3.5 w-3.5" />} {t.notify ? "Email alerts" : "No emails"}
                      </button>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col gap-1">
                    <button
                      type="button"
                      aria-label={`Edit ${t.name}`}
                      onClick={() => {
                        setDone(null);
                        setDraft({ id: t.id, facultyId: t.facultyId, name: t.name, email: t.email, password: "", active: t.active, notify: t.notify });
                      }}
                      className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#01202B]"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${t.name}`}
                      onClick={async () => {
                        if (!confirm(`Delete the login for ${t.name}? Their chats stay in Admin → Messages.`)) return;
                        try {
                          await teachers.remove(t.id);
                        } catch (e) {
                          setErr((e as Error).message);
                        }
                      }}
                      className="rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
    </div>
  );
}
