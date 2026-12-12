import { NextResponse } from "next/server";
import { quickLeadSchema, type Lead } from "../../../../lib/schemas";
import { newId, stamp, store } from "../../../../lib/server/store";

/**
 * Short "name + mobile" leads: asked before a study-material PDF opens, and on a course's "Enrol now".
 * They land in Admin → Leads (tagged with their source) like the full enquiry form.
 *
 * Study material: one lead per mobile number; every PDF the student opens afterwards is added to
 * that lead's message, so the admissions desk sees what they read without a new row per click.
 */
export const dynamic = "force-dynamic";

const digits = (m: string) => m.replace(/\D/g, "").slice(-10);

export async function POST(req: Request) {
  const parsed = quickLeadSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message ?? "Check the form" }, { status: 400 });
  }
  const { name, mobile, source, detail, course } = parsed.data;
  const page = req.headers.get("referer") ?? "";

  try {
    if (source === "study-material") {
      const all = (await store.list("leads")) as unknown as Lead[];
      const existing = all.find((l) => l.source === "study-material" && digits(l.mobile) === digits(mobile));
      if (existing) {
        const opened = existing.message ? existing.message.split("\n") : [];
        if (detail && !opened.includes(detail)) opened.push(detail);
        const next = stamp(existing.id, { ...existing, firstName: name, message: opened.join("\n").slice(-1200) }, existing as never) as Lead;
        await store.put("leads", next as never);
        return NextResponse.json({ success: true, data: { enquiryId: existing.id } });
      }
    }

    const lead = stamp(newId("lead"), {
      source,
      firstName: name,
      lastName: "",
      email: "",
      mobile,
      courseInterest: course ?? (source === "study-material" ? "Study material" : undefined),
      message: detail ?? "",
      page,
      status: "new",
    }) as Lead;
    await store.put("leads", lead as never);

    if (process.env.LEAD_WEBHOOK_URL) {
      await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead),
      }).catch(() => undefined);
    }
    return NextResponse.json({ success: true, data: { enquiryId: lead.id } }, { status: 201 });
  } catch (e) {
    console.error("[leads/quick] save failed", e);
    return NextResponse.json({ success: false, message: "Could not save right now" }, { status: 503 });
  }
}
