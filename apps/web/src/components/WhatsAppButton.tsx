"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useContact } from "./SiteContentProvider";
import { trackContact } from "../lib/track";

/** Pages where a sales chat button would be out of place. */
const HIDDEN_ON = ["/admin", "/faculty-portal", "/dashboard", "/login", "/register", "/forgot-password"];

/** Floating "Chat on WhatsApp" button (bottom-left; Guru AI sits bottom-right). */
export function WhatsAppButton() {
  const pathname = usePathname() || "/";
  const { wa } = useContact();
  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  const href = wa("Hi, I'd like to know more about admissions at The Hind Guru Academy.");

  return (
    <a
      href={href}
      onClick={() => trackContact("whatsapp")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with admissions on WhatsApp"
      className={`${pathname.startsWith("/guru-connect") ? "max-lg:hidden " : ""}hg-float group fixed bottom-[calc(1rem+var(--hg-bottom-bar,0px))] left-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3 text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition hover:bg-[#1EBE5A] sm:bottom-[calc(1.5rem+var(--hg-bottom-bar,0px))] sm:left-6 sm:py-3 sm:pl-3 sm:pr-5`}
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75A13 13 0 0 0 16.04 29C23.21 29 29.05 23.17 29.05 16S23.21 3 16.04 3Zm0 23.62c-1.98 0-3.92-.53-5.6-1.54l-.4-.24-3.97 1.04 1.06-3.86-.26-.4A10.56 10.56 0 0 1 5.4 16c0-5.86 4.77-10.62 10.64-10.62 5.86 0 10.63 4.76 10.63 10.62 0 5.86-4.77 10.62-10.63 10.62Zm5.83-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.89-1.78-2.21-.18-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.57 1.14 3.08 1.3 3.3.16.2 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.2 2 .12.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
      </svg>
      <span className="hidden text-[14px] font-medium sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
