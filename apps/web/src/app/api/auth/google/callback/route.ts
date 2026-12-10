import { NextResponse } from "next/server";
import type { Student } from "../../../../../lib/schemas";
import {
  endMemberSession,
  endStudentSession,
  googleLoginAvailable,
  startMemberSession,
  startStudentSession,
  takeOAuthFlow,
} from "../../../../../lib/server/auth";
import { exchangeGoogleCode } from "../../../../../lib/server/google";
import { stamp, store, type Doc } from "../../../../../lib/server/store";

export const dynamic = "force-dynamic";

/**
 * Google sends the user back here.
 *  - Gmail linked to an active student (admin → Students → Google emails): student session → /dashboard
 *  - Any other Google account: saved in `members`, member session → /account
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const back = (error: string) => NextResponse.redirect(`${url.origin}/login?error=${error}`);
  if (!googleLoginAvailable()) return back("google_off");

  const flow = await takeOAuthFlow(url.searchParams.get("state") ?? "");
  const code = url.searchParams.get("code");
  if (url.searchParams.get("error")) return back("google_cancelled");
  if (!flow || !code) return back("google_expired");

  let profile;
  try {
    profile = await exchangeGoogleCode(req, code, flow.verifier);
  } catch (e) {
    console.error("[google] callback", e);
  }
  if (!profile) return back("google_failed");

  try {
    const students = await store.list<Student & Doc>("students");
    const linked = students.find((s) => s.active && s.googleEmails?.includes(profile.email));
    if (linked) {
      await endMemberSession();
      await startStudentSession(linked.id);
      return NextResponse.redirect(`${url.origin}${flow.next}`);
    }

    const id = `g_${profile.sub}`;
    const existing = await store.get("members", id);
    await store.put(
      "members",
      stamp(id, { email: profile.email, name: profile.name, picture: profile.picture, lastLoginAt: new Date().toISOString() }, existing),
    );
    await endStudentSession();
    await startMemberSession({ mid: id, email: profile.email, name: profile.name, picture: profile.picture });
    return NextResponse.redirect(`${url.origin}/account`);
  } catch (e) {
    console.error("[google] store", e);
    return back("google_unavailable");
  }
}
