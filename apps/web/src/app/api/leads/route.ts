import { NextResponse } from "next/server";
import { contactEnquirySchema } from "@hind-guru/validation";

/**
 * Counselling / contact enquiries from the website.
 *
 * Where a lead goes, in order:
 *  1. LEAD_WEBHOOK_URL (server env var) — any endpoint that accepts a JSON POST, e.g. a Google Apps
 *     Script web app that appends a row to a Google Sheet:
 *
 *       function doPost(e) {
 *         const d = JSON.parse(e.postData.contents);
 *         SpreadsheetApp.getActiveSheet().appendRow([
 *           d.createdAt, d.firstName + " " + d.lastName, d.mobile, d.email, d.courseInterest, d.message, d.page,
 *         ]);
 *         return ContentService.createTextOutput("ok");
 *       }
 *
 *  2. The Hind Guru API (NEXT_PUBLIC_API_URL, or localhost:4000 during development).
 *
 * If neither is reachable the route answers 503 and the form offers WhatsApp / call instead,
 * so a student is never told "received" when nothing was saved.
 */
export const dynamic = "force-dynamic";

const DEV_API = process.env.NODE_ENV === "production" ? undefined : "http://localhost:4000/api/v1";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request" }, { status: 400 });
  }

  const parsed = contactEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message ?? "Invalid enquiry" }, { status: 400 });
  }

  const lead = {
    id: `enq-${crypto.randomUUID().slice(0, 8)}`,
    ...parsed.data,
    page: req.headers.get("referer") ?? "",
    createdAt: new Date().toISOString(),
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  const api = process.env.NEXT_PUBLIC_API_URL || DEV_API;

  if (webhook) {
    try {
      const r = await fetch(webhook, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(lead) });
      if (r.ok) return NextResponse.json({ success: true, data: { enquiryId: lead.id } }, { status: 201 });
    } catch {
      /* fall through to the API */
    }
  }

  if (api) {
    try {
      const r = await fetch(`${api.replace(/\/$/, "")}/contact`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (r.ok) {
        const j = (await r.json().catch(() => null)) as { data?: { enquiryId?: string } } | null;
        return NextResponse.json({ success: true, data: { enquiryId: j?.data?.enquiryId ?? lead.id } }, { status: 201 });
      }
    } catch {
      /* not reachable */
    }
  }

  return NextResponse.json({ success: false, message: "Enquiries cannot be saved right now" }, { status: 503 });
}
