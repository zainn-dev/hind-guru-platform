import { NextResponse } from "next/server";
import { adminLoginAvailable, checkAdminPassword, clientIp, recordFailure, startAdminSession, throttleOk } from "../../../../lib/server/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!adminLoginAvailable()) {
    return NextResponse.json(
      { success: false, message: "Admin login is not set up. Add ADMIN_PASSWORD and SESSION_SECRET in the hosting environment." },
      { status: 503 },
    );
  }
  const ip = clientIp(req);
  if (!throttleOk(`admin:${ip}`)) {
    return NextResponse.json({ success: false, message: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  }
  const { password } = (await req.json().catch(() => ({}))) as { password?: string };
  if (!password || !checkAdminPassword(password)) {
    recordFailure(`admin:${ip}`);
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ success: false, message: "Wrong password." }, { status: 401 });
  }
  await startAdminSession();
  return NextResponse.json({ success: true });
}
