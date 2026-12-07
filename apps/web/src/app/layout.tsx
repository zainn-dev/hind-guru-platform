import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { FloatingGuruAiWidget } from "../components/FloatingGuruAiWidget";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Hind Guru Academy | Dream Big • Learn. Practice. Achieve. | NEET, IIT-JEE & Foundation",
  description:
    "The Hind Guru Academy (Okhla, Jamia Nagar, New Delhi & Shamli) — Admissions Open 2026–27 for NEET-UG, IIT-JEE, Foundation 8th–12th & CBSE Schooling with up to 100% HGST Scholarship.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white text-[#0F172A] antialiased selection:bg-[#2E9E44] selection:text-white">
        <Navbar />
        <main className="pt-[96px] sm:pt-[102px]">{children}</main>
        <Footer />
        <FloatingGuruAiWidget />
      </body>
    </html>
  );
}
