import { createHash, createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Signed-cookie sessions.
 *  - Admin: one shared password in ADMIN_PASSWORD (server env var).
 *  - Student / parent: roll number + PIN created by the admin.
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
