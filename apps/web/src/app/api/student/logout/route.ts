import { NextResponse } from "next/server";
import { endMemberSession, endStudentSession } from "../../../../lib/server/auth";

/** Ends both the student (roll number / linked Google) and the Google member session. */
export async function POST() {
  await endStudentSession();
  await endMemberSession();
  return NextResponse.json({ success: true });
}
