import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { trackLead } from "./track";

export interface LeadInput {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  courseInterest?: string;
  message: string;
}

/** Primary admissions number; also used for WhatsApp. */
export const ADMISSIONS_PHONE = HIND_GURU_SITE_DATA.contact.phones[0]!;
export const WHATSAPP_NUMBER = ADMISSIONS_PHONE.replace(/\D/g, "");

export function whatsappLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Sends an enquiry to /api/leads. Throws when it was not saved, so callers can offer WhatsApp / call. */
export async function submitLead(input: LeadInput): Promise<{ enquiryId: string }> {
  const res = await fetch("/api/leads", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input),
  });
  const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string; data?: { enquiryId: string } } | null;
  if (!res.ok || !json?.success || !json.data) {
    const err = new Error(json?.message || "Enquiry not saved") as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  trackLead(window.location.pathname, { course: input.courseInterest });
  return json.data;
}
