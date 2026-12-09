import { NextResponse } from "next/server";
import type { HgstRegistration } from "../../../../lib/schemas";
import { clientIp, recordFailure, throttleOk } from "../../../../lib/server/auth";
import { getSettings } from "../../../../lib/server/data";
import { store } from "../../../../lib/server/store";

export const dynamic = "force-dynamic";

/** Look up a registration by registration number + mobile, for the printable admit card. */
export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!throttleOk(`admit:${ip}`)) {
    return NextResponse.json({ success: false, message: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  }
  const body = (await req.json().catch(() => ({}))) as { regNo?: string; mobile?: string };
  const regNo = String(body.regNo ?? "").trim().toUpperCase();
  const mobile = String(body.mobile ?? "").replace(/[\s-]/g, "").replace(/^(\+?91)(?=\d{10}$)/, "");

  try {
    const reg = (await store.list<HgstRegistration>("hgst")).find(
      (r) => r.regNo === regNo && r.mobile.replace(/^(\+?91)(?=\d{10}$)/, "") === mobile,
    );
    if (!reg) {
      recordFailure(`admit:${ip}`);
      return NextResponse.json({ success: false, message: "No registration found for that number and mobile." }, { status: 404 });
    }
    const s = await getSettings();
    return NextResponse.json({
      success: true,
      data: {
        regNo: reg.regNo,
        name: reg.name,
        parentName: reg.parentName,
        classLevel: reg.classLevel,
        stream: reg.stream,
        campus: reg.campus,
        examDate: s.hgstExamDate ?? null,
        venue: s.hgstVenue ?? null,
        reportingTime: s.hgstReportingTime ?? null,
        note: s.hgstNote ?? null,
        status: reg.status,
        score: reg.status === "result_declared" ? reg.score ?? null : null,
        scholarship: reg.status === "result_declared" ? reg.scholarship ?? null : null,
      },
    });
  } catch {
    return NextResponse.json({ success: false, message: "Lookup is not available right now." }, { status: 503 });
  }
}
