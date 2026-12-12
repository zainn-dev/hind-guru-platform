import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Signed-cookie sessions.
 *  - Admin: one shared password in ADMIN_PASSWORD (server env var).
 *  - Student / parent: roll number + PIN created by the admin, or "Continue with Google" with a Gmail
 *    the admin linked to the student. Other Google accounts get a member session (/account).
 * SESSION_SECRET (a long random string) signs the cookies. In development a fixed secret and the
 * admin password "admin" are used when the variables are missing; in production logins are refused.
 */

const PROD = process.env.NODE_ENV === "production";
const ADMIN_COOKIE = "hg_admin";
const STUDENT_COOKIE = "hg_student";

function secret() {
  const s = process.env.SESSION_SECRET || (PROD ? "" : "dev-only-session-secret");
  return s;
}

function sign(payload: object) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const mac = createHmac("sha256", secret()).update(body).digest("base64url");
  return `${body}.${mac}`;
}

function verify<T extends { exp: number }>(token: string | undefined): T | null {
  if (!token || !secret()) return null;
  const [body, mac] = token.split(".");
  if (!body || !mac) return null;
  const expected = createHmac("sha256", secret()).update(body).digest();
  const given = Buffer.from(mac, "base64url");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString()) as T;
    return data.exp > Date.now() ? data : null;
  } catch {
    return null;
  }
}

async function setCookie(name: string, value: string, maxAgeSec: number) {
  (await cookies()).set(name, value, { httpOnly: true, secure: PROD, sameSite: "lax", path: "/", maxAge: maxAgeSec });
}

/* ---------------- Admin ---------------- */

export function adminLoginAvailable() {
  return Boolean(secret()) && Boolean(process.env.ADMIN_PASSWORD || !PROD);
}

function adminPassword() {
  return process.env.ADMIN_PASSWORD || (PROD ? "" : "admin");
}

/** Short fingerprint of the admin password, kept inside the admin cookie. */
function adminKey() {
  return createHmac("sha256", secret()).update(`admin:${adminPassword()}`).digest("base64url").slice(0, 22);
}

export function checkAdminPassword(password: string) {
  const real = adminPassword();
  if (!real || !secret()) return false;
  const a = createHash("sha256").update(password).digest();
  const b = createHash("sha256").update(real).digest();
  return timingSafeEqual(a, b);
}

export async function startAdminSession() {
  const days = 7;
  await setCookie(ADMIN_COOKIE, sign({ role: "admin", k: adminKey(), exp: Date.now() + days * 864e5 }), days * 86400);
}

export async function isAdmin() {
  const s = verify<{ role: string; k?: string; exp: number }>((await cookies()).get(ADMIN_COOKIE)?.value);
  return s?.role === "admin" && Boolean(adminPassword()) && s.k === adminKey();
}

export async function endAdminSession() {
  (await cookies()).delete(ADMIN_COOKIE);
}

/* ---------------- Student / parent ---------------- */

export async function startStudentSession(studentId: string) {
  const days = 30;
  await setCookie(STUDENT_COOKIE, sign({ sid: studentId, exp: Date.now() + days * 864e5 }), days * 86400);
}

export async function currentStudentId() {
  return verify<{ sid: string; exp: number }>((await cookies()).get(STUDENT_COOKIE)?.value)?.sid ?? null;
}

export async function endStudentSession() {
  (await cookies()).delete(STUDENT_COOKIE);
}

/* ---------------- Teacher (Guru Connect inbox) ---------------- */

const TEACHER_COOKIE = "hg_teacher";

/** Fingerprint of the stored password hash: changing the password signs the teacher out everywhere. */
function teacherKey(pinHash: string) {
  return createHmac("sha256", secret()).update(`teacher:${pinHash}`).digest("base64url").slice(0, 22);
}

export function teacherLoginAvailable() {
  return Boolean(secret());
}

export async function startTeacherSession(teacherId: string, pinHash: string) {
  const days = 30;
  await setCookie(TEACHER_COOKIE, sign({ tid: teacherId, k: teacherKey(pinHash), exp: Date.now() + days * 864e5 }), days * 86400);
}

/** The signed-in teacher's id and key, still to be checked against the stored record. */
export async function teacherSessionClaim() {
  return verify<{ tid: string; k: string; exp: number }>((await cookies()).get(TEACHER_COOKIE)?.value);
}

export function teacherKeyMatches(claimKey: string, pinHash: string | undefined) {
  if (!pinHash) return false;
  const a = Buffer.from(claimKey);
  const b = Buffer.from(teacherKey(pinHash));
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function endTeacherSession() {
  (await cookies()).delete(TEACHER_COOKIE);
}

/* ---------------- PINs ---------------- */

export function hashPin(pin: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(pin, salt, 32).toString("hex")}`;
}

export function verifyPin(pin: string, stored: string | undefined) {
  if (!stored) return false;
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const a = scryptSync(pin, salt, 32);
  const b = Buffer.from(hash, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

/* ---------------- Simple per-instance throttle for login endpoints ---------------- */

const attempts = new Map<string, { n: number; until: number }>();

/** Returns false when `key` has failed too often in the last 15 minutes. */
export function throttleOk(key: string) {
  const a = attempts.get(key);
  return !a || a.until < Date.now() || a.n < 8;
}

export function recordFailure(key: string) {
  const a = attempts.get(key);
  const fresh = !a || a.until < Date.now();
  attempts.set(key, { n: fresh ? 1 : a!.n + 1, until: fresh ? Date.now() + 15 * 60_000 : a!.until });
}

export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

/* ---------------- Google sign-in ---------------- */

const MEMBER_COOKIE = "hg_member";
const OAUTH_COOKIE = "hg_oauth";

/** "Continue with Google" shows only when GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET and SESSION_SECRET are set. */
export function googleLoginAvailable() {
  return Boolean(secret() && process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

/** Only same-site paths are allowed as the post-login destination. */
export function safeNext(next: string | null | undefined, fallback = "/dashboard") {
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : fallback;
}

/** Saves state + PKCE verifier in a short-lived signed cookie and returns what goes into the Google URL. */
export async function startOAuthFlow(next: string) {
  const state = randomBytes(16).toString("base64url");
  const verifier = randomBytes(32).toString("base64url");
  await setCookie(OAUTH_COOKIE, sign({ state, verifier, next, exp: Date.now() + 10 * 60_000 }), 600);
  return { state, challenge: createHash("sha256").update(verifier).digest("base64url") };
}

/** Reads and clears the OAuth cookie; null when the state does not match (CSRF) or it expired. */
export async function takeOAuthFlow(state: string) {
  const jar = await cookies();
  const data = verify<{ state: string; verifier: string; next: string; exp: number }>(jar.get(OAUTH_COOKIE)?.value);
  jar.delete(OAUTH_COOKIE);
  if (!data || !state) return null;
  const a = Buffer.from(data.state);
  const b = Buffer.from(state);
  return a.length === b.length && timingSafeEqual(a, b) ? data : null;
}

/** A visitor signed in with Google whose Gmail is not linked to a student roll number (yet). */
export type Member = { mid: string; email: string; name: string; picture?: string };

export async function startMemberSession(m: Member) {
  const days = 30;
  await setCookie(MEMBER_COOKIE, sign({ ...m, exp: Date.now() + days * 864e5 }), days * 86400);
}

export async function currentMember(): Promise<Member | null> {
  const s = verify<Member & { exp: number }>((await cookies()).get(MEMBER_COOKIE)?.value);
  return s ? { mid: s.mid, email: s.email, name: s.name, picture: s.picture } : null;
}

export async function endMemberSession() {
  (await cookies()).delete(MEMBER_COOKIE);
}
