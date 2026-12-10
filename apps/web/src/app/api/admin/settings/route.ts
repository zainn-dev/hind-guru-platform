import { NextResponse } from "next/server";
import { settingsSchema } from "../../../../lib/schemas";
import { isAdmin } from "../../../../lib/server/auth";
import { adminError } from "../../../../lib/server/adminCollections";
import { getSettings, revalidatePublic } from "../../../../lib/server/data";
import { stamp, store, storeConfigured } from "../../../../lib/server/store";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ success: false, message: "Please log in again." }, { status: 401 });
  return NextResponse.json({ success: true, data: await getSettings(), databaseConnected: storeConfigured() });
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ success: false, message: "Please log in again." }, { status: 401 });
  const parsed = settingsSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message ?? "Check the form" }, { status: 400 });
  }
  try {
    const existing = await store.get("settings", "site");
    const batches = Array.from(new Set(parsed.data.batches));
    await store.put("settings", stamp("site", { ...parsed.data, batches }, existing));
    revalidatePublic();
    return NextResponse.json({ success: true, data: { ...parsed.data, batches } });
  } catch (e) {
    return adminError(e);
  }
}
