import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { FloatingGuruAiWidget } from "../components/FloatingGuruAiWidget";
import { Preloader } from "../components/Preloader";
import { WhatsAppButton } from "../components/WhatsAppButton";
import { Analytics } from "../components/Analytics";
import { SmoothScroll } from "../components/SmoothScroll";
import { AppTabBar } from "../components/AppTabBar";
import { CustomCursor } from "../components/CustomCursor";
import { HIND_GURU_SITE_DATA } from "@hind-guru/config";
import { SiteContentProvider } from "../components/SiteContentProvider";
import { getSiteContent } from "../lib/server/siteContent";

/** Structured data so Google can show the academy's name, address, phone and socials. */
const { contact } = HIND_GURU_SITE_DATA;
const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "The Hind Guru Academy",
  url: "https://thehindguru.com",
  logo: "https://thehindguru.com/images/logo.png",
  description:
    "NEET-UG, IIT-JEE and Foundation (Class 8–12) coaching with separate Boys & Girls campuses in Okhla, New Delhi, and up to 100% HGST scholarship.",
  telephone: contact.phones[0],
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "D-6, AFE-1, Thokar No. 3, Kalindi Kunj Road, Abul Fazal Enclave, Jamia Nagar, Okhla",
    addressLocality: "New Delhi",
    postalCode: "110025",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  sameAs: Object.values(contact.socials),
};

/** One family for everything, same as vedantu.com: Poppins 400 body, 500/600 UI & headings. */
/**
 * Installed-app mode (PWA / Play Store TWA): runs before first paint and adds `hg-app` to <html> when the
 * site was opened from the home-screen icon (display-mode standalone, iOS navigator.standalone, the
 * TWA referrer, or ?source=pwa|twa from the manifest). Remembered for the tab's session.
 */
const APP_MODE_SCRIPT = `(function(){try{var s=sessionStorage,q=new URLSearchParams(location.search).get("source");if(s.getItem("hg-app")==="1"||q==="pwa"||q==="twa"||matchMedia("(display-mode: standalone)").matches||navigator.standalone===true||document.referrer.indexOf("android-app://")===0){s.setItem("hg-app","1");document.documentElement.classList.add("hg-app")}}catch(e){}})()`;

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thehindguru.com"),
  title: {
    default: "The Hind Guru Academy | NEET, IIT-JEE & Foundation Coaching in Okhla, New Delhi",
    template: "%s | The Hind Guru Academy",
  },
  description:
    "The Hind Guru Academy (Okhla, Jamia Nagar, New Delhi & Shamli) — Admissions Open 2026–27 for NEET-UG, IIT-JEE, Foundation 8th–12th & CBSE Schooling with up to 100% HGST Scholarship.",
  applicationName: "The Hind Guru Academy",
  appleWebApp: { capable: true, title: "Hind Guru", statusBarStyle: "default" },
  icons: {
    icon: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: "The Hind Guru Academy",
    title: "The Hind Guru Academy — Learn. Practice. Achieve.",
    description:
      "NEET-UG, IIT-JEE & Foundation coaching with separate Boys & Girls campuses in Okhla, New Delhi. Up to 100% HGST scholarship.",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E7330",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getSiteContent();
  const orgJsonLd = { ...ORG_JSON_LD, telephone: content.info.phones[0], email: content.info.email };
  return (
    <html lang="en" className={poppins.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white text-[#01202B] antialiased selection:bg-[#2E9E44]/20 selection:text-[#01202B]">
        <script dangerouslySetInnerHTML={{ __html: APP_MODE_SCRIPT }} />
        <noscript>
          <style>{`#hg-preloader{display:none!important}`}</style>
        </noscript>
        <Preloader />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[#1E7330] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to content
        </a>
        <SiteContentProvider value={content}>
        <Navbar />
        {/* 32px notice strip + 64px navbar = 96px fixed header */}
        <main id="main-content" className="flex-1 pt-24">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <FloatingGuruAiWidget />
        <AppTabBar />
        </SiteContentProvider>
        <Analytics />
        <SmoothScroll />
        <CustomCursor />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
