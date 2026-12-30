import type { Metadata } from "next";
import { Space_Grotesk, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";
import ScrollRevealController from "@/components/ScrollRevealController";
import { SITE_META } from "@/data/siteData";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_META.companyName} | ${SITE_META.tagline}`,
  description:
    "TechWithJoshi Private Limited delivers IT consulting, custom software & AI engineering, brand & sales transformation, IT skill training, and talent recruitment — Where Imagination Meets Imagination.",
  keywords: [
    "TechWithJoshi Private Limited",
    "Where Imagination Meets Imagination",
    "Software Development",
    "AI Consulting",
    "Branding & Marketing",
    "IT Training",
    "Placement & Recruitment",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${playfair.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="twj-grain" suppressHydrationWarning>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <ScrollRevealController />
        <Header />
        <div id="main-content">{children}</div>
        <Footer />
        <FloatingWidgets />
      </body>
    </html>
  );
}
