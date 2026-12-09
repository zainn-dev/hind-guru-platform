"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ExternalLink, Eye, EyeOff, FileUp, Pencil, Plus, RotateCcw, Trash2, X } from "lucide-react";
import type { Course, FacultyProfile } from "@hind-guru/types";
import {
  EXAM_CATEGORIES,
  EXAM_CATEGORY_LABEL,
  type ManagedEntry,
  type ManagedItemMap,
  type ManagedKind,
  type SiteInfo,
} from "../../lib/siteContent";
import { GALLERY_CATEGORIES, type GalleryPhoto } from "../../content/gallery";
import type { Faq } from "../../content/faqs";
import { adminFetch } from "./api";
import { Btn, Empty, Field, Loading, Notice, Panel, inputCls, useBusy } from "./ui";
import { imageRatio, uploadFile } from "./upload";

/* ---------------- Data ---------------- */

type PutBody = { key?: string; item?: Record<string, unknown>; order?: number; hidden?: boolean };

function useManaged<K extends ManagedKind>(kind: K) {
  const [entries, setEntries] = useState<ManagedEntry<K>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setEntries(await adminFetch<ManagedEntry<K>[]>(`content/${kind}`));
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [kind]);

  useEffect(() => {
    void reload();
  }, [reload]);

  return {
    entries,
    loading,
    error,
    reload,
    put: (body: PutBody) => adminFetch<{ key: string }>(`content/${kind}`, { method: "PUT", body }),
    remove: (key: string) => adminFetch(`content/${kind}?key=${encodeURIComponent(key)}`, { method: "DELETE" }),
  };
}

/* ---------------- Shared pieces ---------------- */

/** Photo / file picker: upload from the computer or paste a link. Not a <label>, so the buttons inside work normally. */
function FileField({
  label,
  value,
  onChange,
  onRatio,
  accept = "image/jpeg,image/png,image/webp,image/gif",
  hint,
  pdf,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  onRatio?: (ratio: number) => void;
  accept?: string;
  hint?: string;
  pdf?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const up = useBusy();
  const id = React.useId();

  async function pick(file: File | undefined) {
    if (!file) return;
    await up.run(async () => {
      const res = await uploadFile(file);
      onChange(res.url);
      if (res.ratio && onRatio) onRatio(res.ratio);
    }, "Uploaded.");
    if (ref.current) ref.current.value = "";
  }

  return (
    <div className="space-y-1">
      <span className="block text-[12.5px] font-medium text-[#01202B]" id={`${id}-l`}>
        {label}
      </span>
      <div className="flex items-start gap-3">
        {!pdf && (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-[#F8F8F8] text-[11px] text-slate-400">
            {value ? <img src={value} alt="" className="h-full w-full object-cover" /> : "No photo"}
          </div>
        )}
        <div className="min-w-0 flex-1 space-y-2">
          <input
            aria-labelledby={`${id}-l`}
            className={inputCls}
            value={value}
            placeholder={pdf ? "https://drive.google.com/… or upload a PDF" : "https://… or upload a photo"}
            onChange={(e) => onChange(e.target.value)}
            onBlur={async () => {
              if (onRatio && value && !value.startsWith("/api/media/")) {
                const r = await imageRatio(value);
                if (r) onRatio(r);
              }
            }}
          />
          <div className="flex flex-wrap items-center gap-2">
            <input ref={ref} type="file" accept={accept} className="sr-only" tabIndex={-1} onChange={(e) => pick(e.target.files?.[0])} />
            <Btn variant="ghost" busy={up.busy} onClick={() => ref.current?.click()}>
              <FileUp className="h-4 w-4" /> {up.busy ? "Uploading…" : pdf ? "Upload PDF" : "Upload photo"}
            </Btn>
            {value && (
              <a href={value} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[12.5px] text-[#1E7330] underline">
                Open <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
          {up.error && <Notice tone="error">{up.error}</Notice>}
          {hint && <span className="block text-[11.5px] text-slate-500">{hint}</span>}
        </div>
      </div>
    </div>
  );
}

function Badge({ tone, children }: { tone: "gray" | "amber" | "green"; children: React.ReactNode }) {
  const cls = {
    gray: "border-slate-200 bg-slate-100 text-slate-600",
    amber: "border-amber-200 bg-amber-50 text-amber-800",
    green: "border-[#BFE5C8] bg-[#ECF8EE] text-[#1E7330]",
  }[tone];
  return <span className={`rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${cls}`}>{children}</span>;
}

const IconBtn = ({ label, onClick, children, danger }: { label: string; onClick: () => void; children: React.ReactNode; danger?: boolean }) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    onClick={onClick}
    className={`rounded-md p-1.5 transition ${danger ? "text-slate-400 hover:bg-rose-50 hover:text-rose-600" : "text-slate-500 hover:bg-slate-100"}`}
  >
    {children}
  </button>
);

type FormProps<K extends ManagedKind> = {
  initial: ManagedItemMap[K] | null;
  busy: boolean;
  onSubmit: (item: Record<string, unknown>) => void;
  onCancel: () => void;
};

type Summary = { img?: string; title: string; sub?: string; href?: string };

/**
 * List + editor for one section of the website. Built-in items can be edited, hidden or restored;
 * items added here can be edited, hidden or deleted. Arrows change the order on the website.
 */
function ManagedTab<K extends ManagedKind>({
  kind,
  title,
  intro,
  addLabel,
  noun,
  summary,
  Form,
  wide,
}: {
  kind: K;
  title: string;
  intro: React.ReactNode;
  addLabel: string;
  noun: string;
  summary: (item: ManagedItemMap[K]) => Summary;
  Form: (p: FormProps<K>) => React.ReactElement;
  wide?: boolean;
}) {
  const m = useManaged(kind);
  const [editing, setEditing] = useState<{ key: string | null } | null>(null);
  const save = useBusy();
  const act = useBusy();
  const top = useRef<HTMLDivElement>(null);

  const current = editing?.key ? m.entries.find((e) => e.key === editing.key) ?? null : null;
  const shown = m.entries.filter((e) => !e.hidden).length;

  const open = (key: string | null) => {
    save.setError(null);
    save.setOk(null);
    setEditing({ key });
    requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  async function submit(item: Record<string, unknown>) {
    const ok = await save.run(async () => {
      await m.put({ key: editing?.key ?? undefined, item });
      await m.reload();
    }, editing?.key ? "Saved — the website is updated." : `${noun} added — it is live on the website.`);
    if (ok) setEditing(null);
  }

  async function move(i: number, dir: -1 | 1) {
    const a = m.entries[i];
    const b = m.entries[i + dir];
    if (!a || !b) return;
    const orderA = a.order === b.order ? b.order + dir : b.order;
    await act.run(async () => {
      await m.put({ key: a.key, order: orderA });
      await m.put({ key: b.key, order: a.order });
      await m.reload();
    });
  }

  const toggle = (e: ManagedEntry<K>) =>
    act.run(async () => {
      await m.put({ key: e.key, hidden: !e.hidden });
      await m.reload();
    }, e.hidden ? "Shown on the website again." : "Hidden from the website.");

  const undo = (e: ManagedEntry<K>) => {
    const name = summary(e.item).title;
    const msg = e.isDefault
      ? `Undo your changes to “${name}” and go back to the original? (Its position and hidden setting reset too.)`
      : `Delete “${name}” from the website? This cannot be undone.`;
    if (!confirm(msg)) return;
    void act.run(async () => {
      await m.remove(e.key);
      await m.reload();
      if (editing?.key === e.key) setEditing(null);
    }, e.isDefault ? "Original restored." : `${noun} deleted.`);
  };

  return (
    <div className="space-y-5" ref={top}>
      {editing && (
        <Panel
          title={editing.key ? `Edit ${noun.toLowerCase()}` : addLabel}
          actions={<IconBtn label="Close" onClick={() => setEditing(null)}><X className="h-4 w-4" /></IconBtn>}
        >
          {editing.key && !current ? (
            <Loading />
          ) : (
            <Form key={editing.key ?? "new"} initial={current?.item ?? null} busy={save.busy} onSubmit={submit} onCancel={() => setEditing(null)} />
          )}
          {save.error && <div className="mt-3"><Notice tone="error">{save.error}</Notice></div>}
        </Panel>
      )}

      <Panel
        title={`${title} (${shown} on website${m.entries.length > shown ? `, ${m.entries.length - shown} hidden` : ""})`}
        actions={!editing || editing.key ? <Btn onClick={() => open(null)}><Plus className="h-4 w-4" /> {addLabel}</Btn> : undefined}
      >
        <div className="mb-4 text-[13px] text-slate-600">{intro}</div>
        {m.error && <Notice tone="error">{m.error}</Notice>}
        {act.error && <div className="mb-3"><Notice tone="error">{act.error}</Notice></div>}
        {(act.ok || save.ok) && !editing && <div className="mb-3"><Notice tone="ok">{act.ok ?? save.ok}</Notice></div>}
        {m.loading ? (
          <Loading />
        ) : !m.entries.length ? (
          <Empty>Nothing here yet.</Empty>
        ) : (
          <ul className={`divide-y divide-slate-100 ${act.busy ? "pointer-events-none opacity-60" : ""}`}>
            {m.entries.map((e, i) => {
              const s = summary(e.item);
              return (
                <li key={e.key} className={`flex flex-wrap items-center gap-3 py-2.5 sm:flex-nowrap ${e.hidden ? "opacity-60" : ""}`}>
                  {s.img !== undefined && (
                    <div className={`${wide ? "w-20" : "w-12"} h-12 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-[#F8F8F8]`}>
                      {s.img && <img src={s.img} alt="" loading="lazy" className="h-full w-full object-cover" />}
                    </div>
                  )}
                  <div className="min-w-0 flex-1 basis-48">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="truncate text-[14px] font-medium text-[#01202B]">{s.title}</span>
                      {e.hidden && <Badge tone="gray">Hidden</Badge>}
                      {!e.isDefault && <Badge tone="green">Added by you</Badge>}
                      {e.isDefault && e.edited && <Badge tone="amber">Edited</Badge>}
                    </div>
                    {s.sub && <div className="truncate text-[12.5px] text-slate-500">{s.sub}</div>}
                  </div>
                  <div className="flex shrink-0 items-center">
                    <IconBtn label="Move up" onClick={() => move(i, -1)}><ArrowUp className={`h-4 w-4 ${i === 0 ? "opacity-30" : ""}`} /></IconBtn>
                    <IconBtn label="Move down" onClick={() => move(i, 1)}><ArrowDown className={`h-4 w-4 ${i === m.entries.length - 1 ? "opacity-30" : ""}`} /></IconBtn>
                    <IconBtn label={e.hidden ? "Show on website" : "Hide from website"} onClick={() => toggle(e)}>
                      {e.hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </IconBtn>
                    <IconBtn label={`Edit ${s.title}`} onClick={() => open(e.key)}><Pencil className="h-4 w-4" /></IconBtn>
                    {s.href && !e.hidden && (
                      <a href={s.href} target="_blank" rel="noreferrer" aria-label="View on website" title="View on website" className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    {!e.isDefault ? (
                      <IconBtn danger label={`Delete ${s.title}`} onClick={() => undo(e)}><Trash2 className="h-4 w-4" /></IconBtn>
                    ) : e.edited || e.hidden ? (
                      <IconBtn label="Undo changes (restore original)" onClick={() => undo(e)}><RotateCcw className="h-4 w-4" /></IconBtn>
                    ) : (
                      <span className="w-7" />
                    )}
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

function FormActions({ busy, onCancel, label }: { busy: boolean; onCancel: () => void; label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:col-span-2 lg:col-span-4">
      <Btn type="submit" busy={busy}>{label}</Btn>
      <Btn variant="ghost" onClick={onCancel}>Cancel</Btn>
    </div>
  );
}

/* ---------------- Courses ---------------- */

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 90);

function CourseForm({ initial, busy, onSubmit, onCancel }: FormProps<"courses">) {
  const c = initial;
  const [f, setF] = useState({
    title: c?.title ?? "",
    slug: c?.slug ?? "",
    subtitle: c?.subtitle ?? "",
    category: c?.category ?? "NEET",
    batchLabel: c?.batchLabel ?? "",
    classEligibility: c?.classEligibility ?? "",
    durationLabel: c?.durationLabel ?? "",
    lectureCount: String(c?.lectureCount ?? 0),
    testCount: String(c?.testCount ?? 0),
    priceInr: c?.priceInr == null ? "" : String(c.priceInr),
    scholarshipNote: c?.scholarshipNote ?? "",
    thumbnailUrl: c?.thumbnailUrl ?? "",
    facultyIds: c?.facultyIds ?? [],
    outcomes: (c?.outcomes ?? []).join("\n"),
    description: c?.description ?? "",
  });
  const [slugTouched, setSlugTouched] = useState(Boolean(c));
  const faculty = useManaged("faculty");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((x) => ({ ...x, [k]: e.target.value, ...(k === "title" && !slugTouched ? { slug: slugify(e.target.value) } : {}) }));

  return (
    <form
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({
          ...f,
          priceInr: f.priceInr.trim() === "" ? null : Number(f.priceInr),
          outcomes: f.outcomes.split(/\r?\n/).map((l) => l.trim()).filter(Boolean),
          published: c?.published ?? true,
        });
      }}
    >
      <Field label="Course name *" className="sm:col-span-2"><input required className={inputCls} value={f.title} onChange={set("title")} /></Field>
      <Field label="Exam *">
        <select className={inputCls} value={f.category} onChange={set("category")}>
          {EXAM_CATEGORIES.map((x) => <option key={x} value={x}>{EXAM_CATEGORY_LABEL[x]}</option>)}
        </select>
      </Field>
      <Field label="Web address *" hint={`thehindguru.com/courses/${f.slug || "…"}`}>
        <input required className={inputCls} value={f.slug} onChange={(e) => { setSlugTouched(true); setF((x) => ({ ...x, slug: e.target.value })); }} />
      </Field>
      <Field label="One-line summary" className="sm:col-span-2 lg:col-span-4"><input className={inputCls} value={f.subtitle} onChange={set("subtitle")} /></Field>
      <Field label="Batch / timing" hint="e.g. Morning batch 8–11 AM · Starts 1 April"><input className={inputCls} value={f.batchLabel} onChange={set("batchLabel")} /></Field>
      <Field label="Who can join" hint="e.g. Class 11 (going to 12th)"><input className={inputCls} value={f.classEligibility} onChange={set("classEligibility")} /></Field>
      <Field label="Duration" hint="e.g. 1 year"><input className={inputCls} value={f.durationLabel} onChange={set("durationLabel")} /></Field>
      <Field label="Fee (₹)" hint="Leave blank to show “fee on counselling”"><input inputMode="numeric" className={inputCls} value={f.priceInr} onChange={set("priceInr")} placeholder="e.g. 85000" /></Field>
      <Field label="Live lectures"><input type="number" min={0} className={inputCls} value={f.lectureCount} onChange={set("lectureCount")} /></Field>
      <Field label="Tests"><input type="number" min={0} className={inputCls} value={f.testCount} onChange={set("testCount")} /></Field>
      <Field label="Scholarship note" className="sm:col-span-2"><input className={inputCls} value={f.scholarshipNote} onChange={set("scholarshipNote")} placeholder="e.g. Up to 100% via HGST" /></Field>
      <div className="sm:col-span-2">
        <FileField label="Course image" value={f.thumbnailUrl} onChange={(v) => setF((x) => ({ ...x, thumbnailUrl: v }))} />
      </div>
      <Field label="What students get (one point per line)" className="sm:col-span-2">
        <textarea rows={5} className={inputCls} value={f.outcomes} onChange={set("outcomes")} />
      </Field>
      <Field label="Full description" className="sm:col-span-2 lg:col-span-4">
        <textarea rows={4} className={inputCls} value={f.description} onChange={set("description")} />
      </Field>
      <fieldset className="sm:col-span-2 lg:col-span-4">
        <legend className="mb-1.5 text-[12.5px] font-medium text-[#01202B]">Teachers for this course</legend>
        {faculty.loading ? (
          <Loading />
        ) : (
          <div className="grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
            {faculty.entries.filter((t) => !t.hidden).map((t) => (
              <label key={t.key} className="flex items-center gap-2 text-[13px]">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-[#2E9E44]"
                  checked={f.facultyIds.includes(t.item.id)}
                  onChange={(e) =>
                    setF((x) => ({ ...x, facultyIds: e.target.checked ? [...x.facultyIds, t.item.id] : x.facultyIds.filter((id) => id !== t.item.id) }))
                  }
                />
                <span className="truncate">{t.item.name} <span className="text-slate-500">· {t.item.subject}</span></span>
              </label>
            ))}
          </div>
        )}
      </fieldset>
      <FormActions busy={busy} onCancel={onCancel} label={c ? "Save course" : "Add course"} />
    </form>
  );
}

export function CoursesTab() {
  return (
    <ManagedTab
      kind="courses"
      title="Courses"
      noun="Course"
      addLabel="Add course"
      wide
      intro={
        <>
          Change a course&apos;s fee, batch timing, image or details, hide a course that is not running, or add a new one. The order here is the
          order on the Courses page. The syllabus / module list of built-in courses stays as it is.
        </>
      }
      summary={(c: Course) => ({
        img: c.thumbnailUrl,
        title: c.title,
        sub: [EXAM_CATEGORY_LABEL[c.category as keyof typeof EXAM_CATEGORY_LABEL] ?? c.category, c.batchLabel, c.priceInr != null ? `₹${c.priceInr.toLocaleString("en-IN")}` : "Fee on counselling"]
          .filter(Boolean)
          .join(" · "),
        href: `/courses/${c.slug}`,
      })}
      Form={CourseForm}
    />
  );
}

/* ---------------- Faculty ---------------- */

function FacultyForm({ initial, busy, onSubmit, onCancel }: FormProps<"faculty">) {
  const t = initial;
  const [f, setF] = useState({
    name: t?.name ?? "",
    subject: t?.subject ?? "",
    department: t?.department ?? "",
    employeeCode: t?.employeeCode ?? "",
    contactNumber: t?.contactNumber ?? "",
    qualification: t?.qualification ?? "",
    experienceYears: String(t?.experienceYears ?? 0),
    bio: t?.bio ?? "",
    imageUrl: t?.imageUrl ?? "",
    availability: t?.availability ?? "",
  });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((x) => ({ ...x, [k]: e.target.value }));
  return (
    <form className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" onSubmit={(e) => { e.preventDefault(); onSubmit(f); }}>
      <div className="sm:col-span-2 lg:row-span-2">
        <FileField label="Photo" value={f.imageUrl} onChange={(v) => setF((x) => ({ ...x, imageUrl: v }))} hint="A clear face photo, preferably square." />
      </div>
      <Field label="Name *"><input required className={inputCls} value={f.name} onChange={set("name")} /></Field>
      <Field label="Subject *"><input required className={inputCls} value={f.subject} onChange={set("subject")} /></Field>
      <Field label="Qualification"><input className={inputCls} value={f.qualification} onChange={set("qualification")} placeholder="e.g. M.Sc. Physics, B.Ed." /></Field>
      <Field label="Experience (years)"><input type="number" min={0} className={inputCls} value={f.experienceYears} onChange={set("experienceYears")} /></Field>
      <Field label="Department"><input className={inputCls} value={f.department} onChange={set("department")} /></Field>
      <Field label="Employee ID"><input className={inputCls} value={f.employeeCode} onChange={set("employeeCode")} placeholder="e.g. HGA-FA016" /></Field>
      <Field label="Contact number (on ID card)"><input className={inputCls} value={f.contactNumber} onChange={set("contactNumber")} /></Field>
      <Field label="Availability"><input className={inputCls} value={f.availability} onChange={set("availability")} placeholder="e.g. Mon–Sat, 4–6 PM" /></Field>
      <Field label="About the teacher" className="sm:col-span-2 lg:col-span-4"><textarea rows={3} className={inputCls} value={f.bio} onChange={set("bio")} /></Field>
      <FormActions busy={busy} onCancel={onCancel} label={t ? "Save teacher" : "Add teacher"} />
    </form>
  );
}

export function FacultyTab() {
  return (
    <ManagedTab
      kind="faculty"
      title="Faculty"
      noun="Teacher"
      addLabel="Add teacher"
      intro="Add a new teacher, change a photo or details, or hide a teacher who has left. Changes show on the Faculty page, the home page and course pages."
      summary={(t: FacultyProfile) => ({ img: t.imageUrl, title: t.name, sub: [t.subject, t.qualification].filter(Boolean).join(" · "), href: `/faculty/${t.id}` })}
      Form={FacultyForm}
    />
  );
}

/* ---------------- Gallery ---------------- */

function GalleryForm({ initial, busy, onSubmit, onCancel }: FormProps<"gallery">) {
  const p = initial;
  const [f, setF] = useState({
    title: p?.title ?? "",
    caption: p?.caption ?? "",
    category: p?.category ?? GALLERY_CATEGORIES[0]!,
    src: p?.src ?? "",
    ratio: p?.ratio ?? 1.5,
  });
  return (
    <form className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" onSubmit={(e) => { e.preventDefault(); onSubmit(f); }}>
      <div className="sm:col-span-2 lg:row-span-2">
        <FileField label="Photo *" value={f.src} onChange={(v) => setF((x) => ({ ...x, src: v }))} onRatio={(r) => setF((x) => ({ ...x, ratio: Math.round(r * 1000) / 1000 }))} />
      </div>
      <Field label="Title *"><input required className={inputCls} value={f.title} onChange={(e) => setF((x) => ({ ...x, title: e.target.value }))} /></Field>
      <Field label="Album">
        <select className={inputCls} value={f.category} onChange={(e) => setF((x) => ({ ...x, category: e.target.value as GalleryPhoto["category"] }))}>
          {GALLERY_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </Field>
      <Field label="Caption" className="sm:col-span-2"><input className={inputCls} value={f.caption} onChange={(e) => setF((x) => ({ ...x, caption: e.target.value }))} /></Field>
      <FormActions busy={busy} onCancel={onCancel} label={p ? "Save photo" : "Add photo"} />
    </form>
  );
}

export function GalleryTab() {
  return (
    <ManagedTab
      kind="gallery"
      title="Gallery photos"
      noun="Photo"
      addLabel="Add photo"
      wide
      intro="Upload event, campus and batch photos. Big phone photos are shrunk automatically before upload (limit 3 MB)."
      summary={(p: GalleryPhoto) => ({ img: p.src, title: p.title, sub: `${p.category}${p.caption ? ` · ${p.caption}` : ""}`, href: "/gallery" })}
      Form={GalleryForm}
    />
  );
}

/* ---------------- FAQ ---------------- */

function FaqForm({ initial, busy, onSubmit, onCancel }: FormProps<"faqs">) {
  const [f, setF] = useState({ q: initial?.q ?? "", a: initial?.a ?? "" });
  return (
    <form className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" onSubmit={(e) => { e.preventDefault(); onSubmit(f); }}>
      <Field label="Question *" className="sm:col-span-2 lg:col-span-4"><input required className={inputCls} value={f.q} onChange={(e) => setF((x) => ({ ...x, q: e.target.value }))} /></Field>
      <Field label="Answer *" className="sm:col-span-2 lg:col-span-4"><textarea required rows={4} className={inputCls} value={f.a} onChange={(e) => setF((x) => ({ ...x, a: e.target.value }))} /></Field>
      <FormActions busy={busy} onCancel={onCancel} label={initial ? "Save question" : "Add question"} />
    </form>
  );
}

export function FaqTab() {
  return (
    <ManagedTab
      kind="faqs"
      title="FAQs"
      noun="Question"
      addLabel="Add question"
      intro="The first four questions also appear on the home page; all of them are on the FAQ page."
      summary={(x: Faq) => ({ title: x.q, sub: x.a, href: "/faq" })}
      Form={FaqForm}
    />
  );
}

/* ---------------- Contact & announcement ---------------- */

export function SiteInfoTab() {
  const [f, setF] = useState<SiteInfo | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const save = useBusy();

  useEffect(() => {
    adminFetch<SiteInfo>("site-info").then(setF, (e: Error) => setLoadError(e.message));
  }, []);

  if (loadError) return <Notice tone="error">{loadError}</Notice>;
  if (!f) return <Loading />;

  const set = (k: keyof SiteInfo) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        void save.run(async () => {
          setF(await adminFetch<SiteInfo>("site-info", { method: "PUT", body: { ...f, phones: f.phones.filter((p) => p.trim()) } }));
        }, "Saved — the whole website is updated.");
      }}
    >
      <Panel title="Announcement strip (top of every page)">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <Field label="Highlight" hint="Short, e.g. “Admissions open 2026–27”"><input maxLength={60} className={inputCls} value={f.announcementTitle} onChange={set("announcementTitle")} /></Field>
          <Field label="Message" hint="Shown next to it on larger screens"><input maxLength={160} className={inputCls} value={f.announcementText} onChange={set("announcementText")} /></Field>
        </div>
        <div className="mt-4 overflow-hidden rounded-lg bg-[#1E7330] px-4 py-2 text-[12.5px] text-white">
          <span className="font-semibold">{f.announcementTitle || "…"}</span>
          {f.announcementText && <span className="text-white/85"> · {f.announcementText}</span>}
        </div>
      </Panel>

      <Panel title="Phone, WhatsApp & email">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <span className="block text-[12.5px] font-medium text-[#01202B]">Phone numbers (the first one is the main number on buttons)</span>
            {f.phones.map((p, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  aria-label={`Phone ${i + 1}`}
                  className={inputCls}
                  value={p}
                  onChange={(e) => setF({ ...f, phones: f.phones.map((x, j) => (j === i ? e.target.value : x)) })}
                  placeholder="+91-9876543210"
                />
                {f.phones.length > 1 && (
                  <IconBtn danger label={`Remove phone ${i + 1}`} onClick={() => setF({ ...f, phones: f.phones.filter((_, j) => j !== i) })}>
                    <Trash2 className="h-4 w-4" />
                  </IconBtn>
                )}
              </div>
            ))}
            {f.phones.length < 6 && (
              <Btn variant="ghost" onClick={() => setF({ ...f, phones: [...f.phones, ""] })}><Plus className="h-4 w-4" /> Add number</Btn>
            )}
          </div>
          <div className="space-y-3">
            <Field label="WhatsApp number" hint="Used by the green WhatsApp button and “Send on WhatsApp” links. Include 91 for India.">
              <input required className={inputCls} value={f.whatsapp} onChange={set("whatsapp")} />
            </Field>
            <Field label="Email"><input type="email" required className={inputCls} value={f.email} onChange={set("email")} /></Field>
          </div>
        </div>
      </Panel>

      <Panel title="Prospectus PDF">
        <FileField
          pdf
          label="Prospectus link"
          accept="application/pdf"
          value={f.prospectusUrl}
          onChange={(v) => setF({ ...f, prospectusUrl: v })}
          hint="Upload a PDF up to 3 MB. For a bigger file, upload it to Google Drive (Anyone with the link → Viewer) and paste the link here."
        />
      </Panel>

      <div className="flex flex-wrap items-center gap-2">
        <Btn type="submit" busy={save.busy}>Save changes</Btn>
        {save.error && <Notice tone="error">{save.error}</Notice>}
        {save.ok && <Notice tone="ok">{save.ok}</Notice>}
      </div>
    </form>
  );
}
