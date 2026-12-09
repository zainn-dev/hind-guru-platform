import { NextResponse } from "next/server";
import { contactEnquirySchema } from "@hind-guru/validation";
import type { Lead } from "../../../lib/schemas";
import { newId, stamp, store } from "../../../lib/server/store";

/**
 * Counselling / contact enquiries from the website.
 *
 * A lead is saved in the database (DATABASE_URL) and shows up in Admin → Leads. Optionally it is also
 * POSTed as JSON to LEAD_WEBHOOK_URL — e.g. a Google Apps Script web app that appends a row to a sheet:
 *
 *   function doPost(e) {
 *     const d = JSON.parse(e.postData.contents);
 *     SpreadsheetApp.getActiveSheet().appendRow([
 *       d.createdAt, d.firstName + " " + d.lastName, d.mobile, d.email, d.courseInterest, d.message, d.page,
 *     ]);
 *     return ContentService.createTextOutput("ok");
 *   }
 *
 * The request succeeds if at least one of the two worked. Otherwise it answers 503 and the form offers
 * WhatsApp / call instead, so a student is never told "received" when nothing was saved.
 */
export const dynamic = "force-dynamic";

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

  const lead = stamp(newId("lead"), {
    ...parsed.data,
    page: req.headers.get("referer") ?? "",
    status: "new",
  }) as Lead;

  const [saved, sent] = await Promise.all([
    store.put("leads", lead).then(
      () => true,
      (e) => {
        console.error("[leads] save failed", e);
        return false;
      },
    ),
    process.env.LEAD_WEBHOOK_URL
      ? fetch(process.env.LEAD_WEBHOOK_URL, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(lead),
        }).then(
          (r) => r.ok,
          () => false,
        )
      : Promise.resolve(false),
  ]);

  if (saved || sent) return NextResponse.json({ success: true, data: { enquiryId: lead.id } }, { status: 201 });
  return NextResponse.json({ success: false, message: "Enquiries cannot be saved right now" }, { status: 503 });
}
