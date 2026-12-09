/** Conversion events for Google Analytics + Meta Pixel. Safe to call when neither is loaded. */
type W = { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };

export function trackLead(source: string, details: Record<string, string | undefined> = {}) {
  const w = window as unknown as W;
  w.gtag?.("event", "generate_lead", { form: source, ...details });
  w.fbq?.("track", "Lead", { content_name: source, ...details });
}

export function trackRegistration(details: Record<string, string | undefined> = {}) {
  const w = window as unknown as W;
  w.gtag?.("event", "sign_up", { method: "HGST", ...details });
  w.fbq?.("track", "CompleteRegistration", { content_name: "HGST", ...details });
}

export function trackContact(channel: "whatsapp" | "call") {
  const w = window as unknown as W;
  w.gtag?.("event", "contact", { channel });
  w.fbq?.("track", "Contact", { channel });
}
