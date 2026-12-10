import { NextResponse } from "next/server";
import { googleLoginAvailable, safeNext, startOAuthFlow } from "../../../../../lib/server/auth";
import { googleAuthUrl } from "../../../../../lib/server/google";

export const dynamic = "force-dynamic";

/** GET /api/auth/google/start?next=/dashboard → redirects to Google's account chooser. */
export async function GET(req: Request) {
  const origin = new URL(req.url).origin;
  if (!googleLoginAvailable()) return NextResponse.redirect(`${origin}/login?error=google_off`);
  const next = safeNext(new URL(req.url).searchParams.get("next"));
  const { state, challenge } = await startOAuthFlow(next);
  return NextResponse.redirect(googleAuthUrl(req, state, challenge));
}
