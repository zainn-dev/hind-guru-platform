import { NextResponse } from "next/server";
import { teacherLoginSchema } from "../../../../lib/schemas";
import { clientIp, recordFailure, startTeacherSession, teacherLoginAvailable, throttleOk, verifyPin } from "../../../../lib/server/auth";
import { findTeacherByEmail } from "../../../../lib/server/teachers";
import { StoreNotConfigured } from "../../../../lib/server/store";

export const dynamic = "force-dynamic";

/** Teacher login for /teacher: email + password set by the admin (Admin → Teacher logins). */
export async function POST(req: Request) {
  if (!teacherLoginAvailable()) {
    return NextResponse.json({ success: false, message: "Teacher login is not set up yet. Please contact the admin." }, { status: 503 });
  }
  const parsed = teacherLoginSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message ?? "Check the form" }, { status: 400 });
  }
  const { email, password } = parsed.data;
  const ip = clientIp(req);
  if (!throttleOk(`teacher:${ip}`) || !throttleOk(`teacher:${email}`)) {
    return NextResponse.json({ success: false, message: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  }
  try {
    const t = await findTeacherByEmail(email);
    if (!t || !t.active || !verifyPin(password, t.pinHash)) {
      recordFailure(`teacher:${ip}`);
      recordFailure(`teacher:${email}`);
      await new Promise((r) => setTimeout(r, 600));
      return NextResponse.json({ success: false, message: "Wrong email or password." }, { status: 401 });
    }
    await startTeacherSession(t.id, t.pinHash!);
    return NextResponse.json({ success: true });
  } catch (e) {
    if (e instanceof StoreNotConfigured) return NextResponse.json({ success: false, message: "Login is not available right now." }, { status: 503 });
    console.error("[teacher-login]", e);
    return NextResponse.json({ success: false, message: "Something went wrong. Please try again." }, { status: 500 });
  }
}
