import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const description =
  "Kevin Solomon designs and builds fast, custom websites for Bengaluru real estate firms, builders and industrial companies. See Friendly Realtors and Aqualam, live in production.";

export const metadata: Metadata = {
  title: `${SITE.name}: websites for ${SITE.city} businesses`,
  description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    title: `${SITE.name}: ${SITE.tagline.toLowerCase()}`,
    description: "Custom websites, listings, admin panels and lead capture for Bengaluru businesses.",
    images: ["/work/fr-home.webp"],
  },
};

export const viewport: Viewport = { colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${inter.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
