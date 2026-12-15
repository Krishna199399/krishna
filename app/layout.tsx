import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces, Manrope } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { MotifPaper } from "@/components/Motifs";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Manrope({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "C2Ex Consulting | From Opportunity to Manufacturing",
  description:
    "C2Ex connects food business opportunity, investment planning, product and process development, manufacturing projects and business growth.",
};

export const viewport: Viewport = { themeColor: "#faf7f0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${serif.variable}`}>
      <body>
        <MotifPaper />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
