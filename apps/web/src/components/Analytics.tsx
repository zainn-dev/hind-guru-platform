"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

/**
 * Google Analytics 4 + Meta Pixel. Each loads only when its ID is set in the environment
 * (NEXT_PUBLIC_GA_ID = "G-XXXXXXX", NEXT_PUBLIC_META_PIXEL_ID = "1234567890"). Staff pages are not tracked.
 */
export function Analytics() {
  const pathname = usePathname() || "/";
  const first = useRef(true);
  const internal = /^\/(admin|dashboard|faculty-portal)/.test(pathname);

  // Page views on client-side navigation (the first view is sent by the snippets themselves).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (internal) return;
    const w = window as unknown as { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
    if (GA_ID) w.gtag?.("event", "page_view", { page_path: pathname, page_location: window.location.href });
    w.fbq?.("track", "PageView");
  }, [pathname, internal]);

  if (internal || (!GA_ID && !PIXEL_ID)) return null;

  return (
    <>
      {GA_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
