import { NextResponse } from "next/server";
import { hgstRegistrationSchema, type HgstRegistration } from "../../../lib/schemas";
import { getSettings } from "../../../lib/server/data";
import { newId, stamp, store, StoreNotConfigured } from "../../../lib/server/store";

export const dynamic = "force-dynamic";

/** HGST online registration. Returns the registration number shown on the admit card. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = hgstRegistrationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message ?? "Check the form" }, { status: 400 });
  }

  const settings = await getSettings();
  if (!settings.hgstRegistrationOpen) {
    return NextResponse.json({ success: false, message: "HGST registrations are closed right now." }, { status: 409 });
  }

  try {
    const all = await store.list<HgstRegistration>("hgst");
    const existing = all.find((r) => r.mobile === parsed.data.mobile && r.name.toLowerCase() === parsed.data.name.toLowerCase());
    if (existing) {
      return NextResponse.json({ success: true, data: { regNo: existing.regNo, already: true } });
    }

    const year = (settings.hgstExamDate ?? new Date().toISOString()).slice(0, 4);
    const used = new Set(all.map((r) => r.regNo));
    let n = all.length + 1;
    let regNo = `HGST${year}-${String(n).padStart(4, "0")}`;
    while (used.has(regNo)) regNo = `HGST${year}-${String(++n).padStart(4, "0")}`;

    const reg = stamp(newId("hgst"), { ...parsed.data, regNo, status: "registered" as const });
    await store.put("hgst", reg);
    return NextResponse.json({ success: true, data: { regNo } }, { status: 201 });
  } catch (e) {
    if (!(e instanceof StoreNotConfigured)) console.error("[hgst]", e);
    return NextResponse.json({ success: false, message: "Registration could not be saved right now." }, { status: 503 });
  }
}
