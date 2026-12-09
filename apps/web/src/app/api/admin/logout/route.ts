import { NextResponse } from "next/server";
import { endAdminSession } from "../../../../lib/server/auth";

export async function POST() {
  endAdminSession();
  return NextResponse.json({ success: true });
}
