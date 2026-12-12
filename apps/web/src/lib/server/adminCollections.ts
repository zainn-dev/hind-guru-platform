import { createHash } from "node:crypto";
import type { z } from "zod";
import {
  attendanceSchema,
  chatReplySchema,
  hgstUpdateSchema,
  leadUpdateSchema,
  postSchema,
  resultSchema,
  reviewSchema,
  studentSchema,
  teacherSchema,
  testSchema,
} from "../schemas";
import { hashPin } from "./auth";
import { NextResponse } from "next/server";
import { newId, store, StoreNotConfigured, type Collection, type Doc } from "./store";

/**
 * What the admin dashboard may do with each collection.
 *  - `create`: schema for POST (and full-replace PUT) — omitted where records come from public forms.
 *  - `patch`:  schema for partial PUT (leads / HGST: status, notes, score…).
 */
type Rule = {
  prefix: string;
  create?: z.ZodTypeAny;
  patch?: z.ZodTypeAny;
  /** Business checks + field preparation. Throw an Error with a message to reject. */
  prepare?: (data: Record<string, unknown>, existing: Doc | null) => Promise<Record<string, unknown>>;
  /** Fixed id (upsert) instead of a random one. */
  idFor?: (data: Record<string, unknown>) => string;
  /** Public pages show this collection, so refresh them after changes. */
  publicContent?: boolean;
};

export class AdminInputError extends Error {}

export const ADMIN_RULES: Partial<Record<Collection, Rule>> = {
  leads: { prefix: "lead", patch: leadUpdateSchema },
  /** Guru Connect chat: admin can read every thread and reply in it. */
  messages: {
    prefix: "msg",
    create: chatReplySchema,
    async prepare(data) {
      const all = await store.list("messages");
      const first = all.find((m) => m.threadId === data.threadId);
      if (!first) throw new AdminInputError("This conversation no longer exists.");
      return {
        threadId: data.threadId,
        facultyId: first.facultyId,
        facultyName: first.facultyName,
        studentName: first.studentName,
        mobile: first.mobile,
        from: "faculty",
        text: data.text,
      };
    },
  },
  /** Teacher logins for /teacher: one per faculty member, email unique, password stored hashed. */
  teachers: {
    prefix: "tch",
    create: teacherSchema,
    async prepare(data, existing) {
      const all = await store.list("teachers");
      const others = all.filter((t) => t.id !== existing?.id);
      if (others.some((t) => t.email === data.email)) throw new AdminInputError("Another teacher already uses this email.");
      if (others.some((t) => t.facultyId === data.facultyId)) throw new AdminInputError("This faculty member already has a login. Edit that one instead.");
      const { password, ...rest } = data as { password?: string };
      if (!existing && !password) throw new AdminInputError("Set a password for the new teacher login.");
      return {
        ...rest,
        pinHash: password ? hashPin(password) : existing?.pinHash,
        failedLogins: password ? 0 : existing?.failedLogins,
      };
    },
  },
  hgst: { prefix: "hgst", patch: hgstUpdateSchema },
  students: {
    prefix: "stu",
    create: studentSchema,
    async prepare(data, existing) {
      const all = await store.list("students");
      if (all.some((s) => s.rollNo === data.rollNo && s.id !== existing?.id)) {
        throw new AdminInputError(`Roll number ${data.rollNo} is already used.`);
      }
      const emails = (data.googleEmails as string[] | undefined) ?? [];
      const taken = all.find((s) => s.id !== existing?.id && (s.googleEmails as string[] | undefined)?.some((e) => emails.includes(e)));
      if (taken) throw new AdminInputError(`That Google email is already linked to ${taken.rollNo}.`);
      const { pin, ...rest } = data as { pin?: string };
      if (!existing && !pin) throw new AdminInputError("Set a PIN for the new student.");
      return {
        ...rest,
        pinHash: pin ? hashPin(pin) : existing?.pinHash,
        failedLogins: pin ? 0 : existing?.failedLogins,
        lockedUntil: pin ? undefined : existing?.lockedUntil,
      };
    },
  },
  tests: { prefix: "test", create: testSchema },
  attendance: {
    prefix: "att",
    create: attendanceSchema,
    idFor: (d) => `att_${createHash("sha1").update(String(d.batch)).digest("hex").slice(0, 10)}_${d.date}`,
  },
  results: { prefix: "res", create: resultSchema, publicContent: true },
  reviews: { prefix: "rev", create: reviewSchema, publicContent: true },
  posts: {
    prefix: "post",
    create: postSchema,
    publicContent: true,
    async prepare(data, existing) {
      const all = await store.list("posts");
      if (all.some((p) => p.slug === data.slug && p.id !== existing?.id)) {
        throw new AdminInputError("Another article already uses this slug.");
      }
      const publishedAt = data.published ? (existing?.publishedAt as string | undefined) ?? new Date().toISOString() : undefined;
      return { ...data, publishedAt };
    },
  },
};

/** Never send secrets to the browser. */
export function toClient(doc: Doc) {
  if (!("pinHash" in doc) && !("failedLogins" in doc)) return doc;
  const { pinHash, failedLogins: _f, ...rest } = doc as Doc & { pinHash?: string; failedLogins?: number };
  return { ...rest, pinSet: Boolean(pinHash) };
}

export function newDocId(rule: Rule, data: Record<string, unknown>) {
  return rule.idFor ? rule.idFor(data) : newId(rule.prefix);
}

export function adminError(e: unknown) {
  if (e instanceof AdminInputError) return NextResponse.json({ success: false, message: e.message }, { status: 400 });
  if (e instanceof StoreNotConfigured) return NextResponse.json({ success: false, message: e.message }, { status: 503 });
  console.error("[admin]", e);
  return NextResponse.json({ success: false, message: "Something went wrong. Please try again." }, { status: 500 });
}
