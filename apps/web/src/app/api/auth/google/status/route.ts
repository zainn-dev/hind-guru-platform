import { NextResponse } from "next/server";
import { googleLoginAvailable } from "../../../../../lib/server/auth";

export const dynamic = "force-dynamic";

/** Lets the login / register pages show "Continue with Google" only when it is set up. */
export async function GET() {
  return NextResponse.json({ enabled: googleLoginAvailable() });
}
