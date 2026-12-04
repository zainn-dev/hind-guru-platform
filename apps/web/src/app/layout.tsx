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
  title: "The Hind Guru Academy | Learn. Practice. Achieve. | NEET, IIT-JEE, CUET, CLAT & Foundation",
  description:
    "The Hind Guru Academy (Okhla, Jamia Nagar, New Delhi) — Complete preparation for NEET-UG, IIT-JEE (Mains & Advanced), Foundation 8th–10th, CUET, CLAT & UPSC with Guru AI, Guru Shorts & Quick Meet.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen mesh-bg antialiased selection:bg-[#363C7A] selection:text-[#FFD447]">
        <Navbar />
        <main className="pt-[108px]">{children}</main>
        <Footer />
        <FloatingGuruAiWidget />
      </body>
    </html>
  );
}
