import type { ChatMessage, Teacher } from "../schemas";
import { teacherKeyMatches, teacherSessionClaim } from "./auth";
import { store, type Doc } from "./store";

/** Server helpers for teacher logins (/teacher) and their Guru Connect inbox. */

export type TeacherDoc = Doc & Teacher & { pinHash?: string; failedLogins?: number };

export async function findTeacherByEmail(email: string) {
  const all = (await store.list("teachers")) as TeacherDoc[];
  return all.find((t) => t.email === email.trim().toLowerCase()) ?? null;
}

export async function teacherForFaculty(facultyId: string) {
  const all = (await store.list("teachers")) as TeacherDoc[];
  return all.find((t) => t.facultyId === facultyId && t.active) ?? null;
}

/** The signed-in, still active teacher, or null. */
export async function currentTeacher(): Promise<TeacherDoc | null> {
  const claim = await teacherSessionClaim();
  if (!claim) return null;
  const t = (await store.get("teachers", claim.tid)) as TeacherDoc | null;
  if (!t || !t.active || !teacherKeyMatches(claim.k, t.pinHash)) return null;
  return t;
}

/** Safe to show to the teacher in the browser: no password hash, no student phone number. */
export function publicTeacher(t: TeacherDoc) {
  return { id: t.id, name: t.name, email: t.email, facultyId: t.facultyId, notify: t.notify };
}

export function messageForTeacher(m: ChatMessage) {
  const { mobile: _m, ...rest } = m;
  return rest;
}

export async function teacherMessages(facultyId: string) {
  const all = (await store.list("messages")) as unknown as ChatMessage[];
  return all.filter((m) => m.facultyId === facultyId);
}
