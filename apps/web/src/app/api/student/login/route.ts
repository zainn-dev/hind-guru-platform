import { NextResponse } from "next/server";
import type { Student } from "../../../../lib/schemas";
import { clientIp, recordFailure, startStudentSession, throttleOk, verifyPin } from "../../../../lib/server/auth";
import { store, type Doc } from "../../../../lib/server/store";

export const dynamic = "force-dynamic";

type StoredStudent = Student & { pinHash?: string; failedLogins?: number; lockedUntil?: string };

/** Student / parent login with roll number + PIN. Five wrong PINs lock the account for 15 minutes. */
export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!throttleOk(`student:${ip}`)) {
    return NextResponse.json({ success: false, message: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  }
  const body = (await req.json().catch(() => ({}))) as { rollNo?: string; pin?: string };
  const rollNo = String(body.rollNo ?? "").trim().toUpperCase();
  const pin = String(body.pin ?? "").trim();
  if (!rollNo || !pin) return NextResponse.json({ success: false, message: "Enter your roll number and PIN." }, { status: 400 });

  let student: (StoredStudent & Doc) | undefined;
  try {
    student = (await store.list<StoredStudent & Doc>("students")).find((s) => s.rollNo === rollNo);
  } catch {
    return NextResponse.json({ success: false, message: "Login is not available right now." }, { status: 503 });
  }

  const fail = (message = "Roll number or PIN is incorrect.") => {
    recordFailure(`student:${ip}`);
    return NextResponse.json({ success: false, message }, { status: 401 });
  };

  if (!student || !student.active || !student.pinHash) return fail();
  if (student.lockedUntil && new Date(student.lockedUntil) > new Date()) {
    return fail("Too many wrong PINs. Try again in 15 minutes or ask the academy to reset your PIN.");
  }
  if (!verifyPin(pin, student.pinHash)) {
    const failed = (student.failedLogins ?? 0) + 1;
    await store.put("students", {
      ...student,
      failedLogins: failed >= 5 ? 0 : failed,
      lockedUntil: failed >= 5 ? new Date(Date.now() + 15 * 60_000).toISOString() : student.lockedUntil,
    });
    return fail();
  }
  if (student.failedLogins || student.lockedUntil) {
    await store.put("students", { ...student, failedLogins: 0, lockedUntil: undefined });
  }
  await startStudentSession(student.id);
  return NextResponse.json({ success: true });
}
