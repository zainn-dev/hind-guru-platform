/**
 * Google OAuth 2.0 (authorization code + PKCE) without extra libraries.
 * Needs GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET. In Google Cloud Console the OAuth client's
 * "Authorized redirect URI" must be <site>/api/auth/google/callback for every domain in use.
 */

export type GoogleProfile = { sub: string; email: string; name: string; picture?: string };

export function googleRedirectUri(req: Request) {
  return `${new URL(req.url).origin}/api/auth/google/callback`;
}

export function googleAuthUrl(req: Request, state: string, challenge: string) {
  const u = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  u.search = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID ?? "",
    redirect_uri: googleRedirectUri(req),
    response_type: "code",
    scope: "openid email profile",
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
    prompt: "select_account",
  }).toString();
  return u.toString();
}

/**
 * Swaps the code for tokens and reads the ID token. The token comes straight from Google's token
 * endpoint over TLS with our client secret, so its signature does not need re-checking here
 * (Google's guidance); issuer, audience, expiry and email_verified are still checked.
 */
export async function exchangeGoogleCode(req: Request, code: string, verifier: string): Promise<GoogleProfile | null> {
  const clientId = process.env.GOOGLE_CLIENT_ID ?? "";
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      redirect_uri: googleRedirectUri(req),
      grant_type: "authorization_code",
      code_verifier: verifier,
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    console.error("[google] token exchange failed", res.status, (await res.text()).slice(0, 300));
    return null;
  }
  const { id_token } = (await res.json()) as { id_token?: string };
  const part = id_token?.split(".")[1];
  if (!part) return null;
  const c = JSON.parse(Buffer.from(part, "base64url").toString()) as {
    iss?: string;
    aud?: string;
    exp?: number;
    sub?: string;
    email?: string;
    email_verified?: boolean;
    name?: string;
    picture?: string;
  };
  const issOk = c.iss === "https://accounts.google.com" || c.iss === "accounts.google.com";
  if (!issOk || c.aud !== clientId || !c.exp || c.exp * 1000 < Date.now() || !c.sub || !c.email || !c.email_verified) {
    return null;
  }
  return { sub: c.sub, email: c.email.toLowerCase(), name: c.name || c.email.split("@")[0], picture: c.picture };
}
