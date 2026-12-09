"use client";

import React, { createContext, useContext } from "react";
import { DEFAULT_SITE_CONTENT, telHref, waHref, type SiteContent } from "../lib/siteContent";

const SiteContentContext = createContext<SiteContent>(DEFAULT_SITE_CONTENT);

/** Courses, faculty, FAQs and contact info as edited in the admin, for client components. */
export function SiteContentProvider({ value, children }: { value: SiteContent; children: React.ReactNode }) {
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export const useSiteContent = () => useContext(SiteContentContext);

/** Main phone, WhatsApp, email and prospectus link as set in the admin. */
export function useContact() {
  const { info } = useSiteContent();
  const phone = info.phones[0] ?? "";
  return {
    phone,
    tel: telHref(phone),
    email: info.email,
    prospectusUrl: info.prospectusUrl,
    whatsappDigits: info.whatsapp.replace(/\D/g, ""),
    wa: (message: string) => waHref(info.whatsapp, message),
  };
}
