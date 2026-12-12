import { NextResponse } from "next/server";
import { endTeacherSession } from "../../../../lib/server/auth";

export const dynamic = "force-dynamic";

export async function POST() {
  await endTeacherSession();
  return NextResponse.json({ success: true });
}
