"use client";

import React, { useState } from "react";
import { ExternalLink, Pencil, Star, Trash2 } from "lucide-react";
import { RESULT_EXAMS, type Post, type ResultEntry, type Review } from "../../lib/schemas";
import { fmtDate, useCollection } from "./api";
import { Btn, Empty, Field, Loading, Notice, Panel, Table, inputCls, useBusy } from "./ui";

function RowActions({ onEdit, onDelete, label }: { onEdit: () => void; onDelete: () => void; label: string }) {
  return (
    <td className="whitespace-nowrap py-2.5 text-right">
      <button type="button" aria-label={`Edit ${label}`} onClick={onEdit} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100"><Pencil className="h-4 w-4" /></button>
      <button type="button" aria-label={`Delete ${label}`} onClick={() => confirm(`Delete ${label}?`) && onDelete()} className="rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
    </td>
  );
}

/* ---------------- Results wall ---------------- */

export function ResultsTab() {
  const results = useCollection<ResultEntry>("results");
  const blank = { name: "", exam: "NEET" as ResultEntry["exam"], year: String(new Date().getFullYear()), score: "", detail: "" };
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<string | null>(null);
  const save = useBusy();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await save.run(() => (editing ? results.update(editing, form) : results.create(form)), "Saved — it is on the home page and Results page now.");
    if (ok) { setForm({ ...blank, exam: form.exam, year: form.year }); setEditing(null); }
  }

  return (
    <div className="space-y-5">
      <Panel title={editing ? "Edit result" : "Add a result"}>
        <p className="mb-4 text-[13px] text-slate-600">
          Results already in the prospectus data are always shown. Add new selections here — they appear on the home page results wall with a year filter.
        </p>
        <form onSubmit={submit} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <Field label="Student name *"><input required className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label="Exam *">
            <select className={inputCls} value={form.exam} onChange={(e) => setForm({ ...form, exam: e.target.value as ResultEntry["exam"] })}>
              {RESULT_EXAMS.map((x) => <option key={x}>{x}</option>)}
            </select>
          </Field>
          <Field label="Year *"><input type="number" required className={inputCls} value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} /></Field>
          <Field label="Score / rank *"><input required placeholder="e.g. 655 or AIR 1240" className={inputCls} value={form.score} onChange={(e) => setForm({ ...form, score: e.target.value })} /></Field>
          <Field label="College / note"><input placeholder="e.g. AIIMS Delhi" className={inputCls} value={form.detail} onChange={(e) => setForm({ ...form, detail: e.target.value })} /></Field>
          <div className="flex flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-5">
            <Btn type="submit" busy={save.busy}>{editing ? "Save" : "Add result"}</Btn>
            {editing && <Btn variant="ghost" onClick={() => { setEditing(null); setForm(blank); }}>Cancel</Btn>}
            {save.error && <Notice tone="error">{save.error}</Notice>}
            {save.ok && <Notice tone="ok">{save.ok}</Notice>}
          </div>
        </form>
      </Panel>
      <Panel title={`Added results (${results.items.length})`}>
        {results.loading ? <Loading /> : !results.items.length ? <Empty>No extra results yet.</Empty> : (
          <Table head={["Year", "Exam", "Name", "Score", "Note", ""]} minWidth={600}>
            {[...results.items].sort((a, b) => b.year - a.year).map((r) => (
              <tr key={r.id} className="border-b border-slate-100 last:border-0">
                <td className="py-2.5 pr-3">{r.year}</td>
                <td className="py-2.5 pr-3">{r.exam}</td>
                <td className="py-2.5 pr-3 font-medium">{r.name}</td>
                <td className="py-2.5 pr-3">{r.score}</td>
                <td className="py-2.5 pr-3 text-slate-600">{r.detail}</td>
                <RowActions label={r.name} onDelete={() => results.remove(r.id)} onEdit={() => { setEditing(r.id); setForm({ name: r.name, exam: r.exam, year: String(r.year), score: r.score, detail: r.detail ?? "" }); }} />
              </tr>
            ))}
          </Table>
        )}
      </Panel>
    </div>
  );
}

/* ---------------- Reviews ---------------- */

export function ReviewsTab({ googleConnected }: { googleConnected: boolean }) {
  const reviews = useCollection<Review>("reviews");
  const blank = { author: "", role: "Parent" as Review["role"], rating: "5", text: "" };
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<string | null>(null);
  const save = useBusy();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await save.run(() => (editing ? reviews.update(editing, form) : reviews.create(form)), "Saved — shown on the home page.");
    if (ok) { setForm(blank); setEditing(null); }
  }

  return (
    <div className="space-y-5">
      <Notice tone={googleConnected ? "ok" : "info"}>
        {googleConnected
          ? "Google reviews are connected — the home page shows your live Google rating and latest reviews, followed by the ones below."
          : "To show your live Google rating, add GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in Vercel. Until then, add genuine parent / student reviews here (with their permission)."}
      </Notice>
      <Panel title={editing ? "Edit review" : "Add a review"}>
        <form onSubmit={submit} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Field label="Name *"><input required className={inputCls} placeholder="e.g. Mrs. Nazia (mother of Areeba)" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} /></Field>
          <Field label="Who">
            <select className={inputCls} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Review["role"] })}>
              <option>Parent</option><option>Student</option>
            </select>
          </Field>
          <Field label="Stars">
            <select className={inputCls} value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })}>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}
            </select>
          </Field>
          <Field label="Review *" className="sm:col-span-3"><textarea required rows={3} className={inputCls} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} /></Field>
          <div className="flex flex-wrap items-center gap-2 sm:col-span-3">
            <Btn type="submit" busy={save.busy}>{editing ? "Save" : "Add review"}</Btn>
            {editing && <Btn variant="ghost" onClick={() => { setEditing(null); setForm(blank); }}>Cancel</Btn>}
            {save.error && <Notice tone="error">{save.error}</Notice>}
            {save.ok && <Notice tone="ok">{save.ok}</Notice>}
          </div>
        </form>
      </Panel>
      <Panel title={`Reviews (${reviews.items.length})`}>
        {reviews.loading ? <Loading /> : !reviews.items.length ? <Empty>No reviews added.</Empty> : (
          <Table head={["Name", "Stars", "Review", ""]} minWidth={600}>
            {reviews.items.map((r) => (
              <tr key={r.id} className="border-b border-slate-100 align-top last:border-0">
                <td className="py-2.5 pr-3 font-medium">{r.author}<div className="text-[12px] font-normal text-slate-500">{r.role}</div></td>
                <td className="whitespace-nowrap py-2.5 pr-3"><Star className="inline h-3.5 w-3.5 fill-[#FFB400] text-[#FFB400]" /> {r.rating}</td>
                <td className="py-2.5 pr-3 text-slate-600">{r.text}</td>
                <RowActions label={`review by ${r.author}`} onDelete={() => reviews.remove(r.id)} onEdit={() => { setEditing(r.id); setForm({ author: r.author, role: r.role, rating: String(r.rating), text: r.text }); }} />
              </tr>
            ))}
          </Table>
        )}
      </Panel>
    </div>
  );
}

/* ---------------- Blog ---------------- */

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 90);

export function BlogTab() {
  const posts = useCollection<Post>("posts");
  const blank = { title: "", slug: "", excerpt: "", body: "", cover: "", published: false };
  const [form, setForm] = useState(blank);
  const [slugTouched, setSlugTouched] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const save = useBusy();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await save.run(
      () => (editing ? posts.update(editing, form) : posts.create(form)),
      form.published ? `Published at /blog/${form.slug}` : "Saved as a draft (not visible on the site).",
    );
    if (ok) { setForm(blank); setEditing(null); setSlugTouched(false); }
  }

  return (
    <div className="space-y-5">
      <Panel title={editing ? "Edit article" : "Write an article"}>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Title *">
              <input required className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: slugTouched ? form.slug : slugify(e.target.value) })} />
            </Field>
            <Field label="Web address *" hint={`thehindguru.com/blog/${form.slug || "…"}`}>
              <input required className={inputCls} value={form.slug} onChange={(e) => { setSlugTouched(true); setForm({ ...form, slug: slugify(e.target.value) }); }} />
            </Field>
          </div>
          <Field label="One-line summary * (shown in Google and on the blog list)">
            <input required maxLength={300} className={inputCls} value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
          </Field>
          <Field label="Cover image URL (optional)"><input className={inputCls} placeholder="https://…" value={form.cover} onChange={(e) => setForm({ ...form, cover: e.target.value })} /></Field>
          <Field label="Article *" hint="Formatting: ## Heading · **bold** · - bullet · [link text](/scholarship) · blank line between paragraphs">
            <textarea required rows={14} className={`${inputCls} font-mono text-[13px] leading-relaxed`} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
          </Field>
          <label className="flex items-center gap-2 text-[13px]">
            <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="h-4 w-4 accent-[#2E9E44]" /> Published (visible on the website)
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <Btn type="submit" busy={save.busy}>{editing ? "Save article" : form.published ? "Publish" : "Save draft"}</Btn>
            {editing && <Btn variant="ghost" onClick={() => { setEditing(null); setForm(blank); }}>Cancel</Btn>}
            {save.error && <Notice tone="error">{save.error}</Notice>}
            {save.ok && <Notice tone="ok">{save.ok}</Notice>}
          </div>
        </form>
      </Panel>
      <Panel title={`Your articles (${posts.items.length})`} actions={<a href="/blog" target="_blank" className="inline-flex items-center gap-1 text-[13px] text-[#1E7330] hover:underline">Open blog <ExternalLink className="h-3.5 w-3.5" /></a>}>
        <p className="mb-3 text-[13px] text-slate-600">Two starter articles ship with the website. Write one with the same web address to replace a starter article.</p>
        {posts.loading ? <Loading /> : !posts.items.length ? <Empty>No articles written yet.</Empty> : (
          <Table head={["Title", "Status", "Updated", ""]} minWidth={560}>
            {posts.items.map((p) => (
              <tr key={p.id} className="border-b border-slate-100 last:border-0">
                <td className="py-2.5 pr-3"><div className="font-medium">{p.title}</div><div className="text-[12px] text-slate-500">/blog/{p.slug}</div></td>
                <td className="py-2.5 pr-3">{p.published ? <span className="text-[#1E7330]">Published</span> : <span className="text-slate-500">Draft</span>}</td>
                <td className="whitespace-nowrap py-2.5 pr-3 text-slate-600">{fmtDate(p.updatedAt)}</td>
                <RowActions label={`"${p.title}"`} onDelete={() => posts.remove(p.id)} onEdit={() => { setEditing(p.id); setSlugTouched(true); setForm({ title: p.title, slug: p.slug, excerpt: p.excerpt, body: p.body, cover: p.cover ?? "", published: p.published }); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
              </tr>
            ))}
          </Table>
        )}
      </Panel>
    </div>
  );
}
