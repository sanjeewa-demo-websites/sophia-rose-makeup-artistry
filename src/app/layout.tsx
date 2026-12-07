import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import { site } from "@/content/site";
import "./globals.css";

const title = "Sophia Rose Makeup Artistry | Bridal, Soft Glam & Editorial";
const description = "Discover Sophia Rose Makeup Artistry, a luxury editorial beauty portfolio featuring bridal makeup, soft glam and fashion-inspired looks.";

function getSiteUrl(): URL | undefined {
  const value = process.env.SITE_URL?.trim();
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url;
  } catch {
    // A verified deployment URL is optional for local previews.
  }
  return undefined;
}

const metadataBase = getSiteUrl();

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase, alternates: { canonical: "/" } } : {}),
  title: { default: title, template: "%s | Sophia Rose" },
  description,
  applicationName: site.name,
  // Staging and demo content must not be indexed until production approval.
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    title,
    description,
    siteName: site.name,
    type: "website",
    locale: "en_US",
    ...(metadataBase ? { url: "/", images: [{ url: "/images/home/hero.webp", width: 1086, height: 1448, alt: "Illustrative editorial makeup portrait" }] } : {}),
  },
  twitter: {
    card: metadataBase ? "summary_large_image" : "summary",
    title,
    description,
    ...(metadataBase ? { images: ["/images/home/hero.webp"] } : {}),
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
