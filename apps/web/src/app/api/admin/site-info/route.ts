import { NextResponse } from "next/server";
import { siteInfoSchema } from "../../../../lib/siteContent";
import { isAdmin } from "../../../../lib/server/auth";
import { adminError } from "../../../../lib/server/adminCollections";
import { revalidatePublic } from "../../../../lib/server/data";
import { getSiteInfo } from "../../../../lib/server/siteContent";
import { stamp, store } from "../../../../lib/server/store";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ success: false, message: "Please log in again." }, { status: 401 });
  return NextResponse.json({ success: true, data: await getSiteInfo() });
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ success: false, message: "Please log in again." }, { status: 401 });
  const parsed = siteInfoSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message ?? "Check the form" }, { status: 400 });
  }
  try {
    const existing = await store.get("settings", "info");
    await store.put("settings", stamp("info", parsed.data, existing));
    revalidatePublic();
    return NextResponse.json({ success: true, data: parsed.data });
  } catch (e) {
    return adminError(e);
  }
}
