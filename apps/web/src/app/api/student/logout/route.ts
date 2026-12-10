import { NextResponse } from "next/server";
import { endStudentSession } from "../../../../lib/server/auth";

export async function POST() {
  await endStudentSession();
  return NextResponse.json({ success: true });
}
