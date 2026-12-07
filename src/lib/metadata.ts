import type { Metadata } from "next";
import { site } from "@/content/site";

function getSiteUrl(): URL | undefined {
  try {
    const value = process.env.SITE_URL?.trim();
    if (!value) return undefined;
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url;
  } catch {
    // A verified deployment URL is optional for local previews.
  }
}

export const metadataBase = getSiteUrl();

export function createPageMetadata({ title, description, path, image = "/images/home/hero.webp", home = false }: {
  title: string;
  description: string;
  path: string;
  image?: string;
  home?: boolean;
}): Metadata {
  const fullTitle = home ? title : `${title} | Sophia Rose`;
  return {
    title: home ? { absolute: title } : title,
    description,
    ...(metadataBase ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title: fullTitle, description, siteName: site.name, type: "website", locale: "en_US",
      ...(metadataBase ? { url: path, images: [{ url: image, alt: "Illustrative makeup artistry photograph" }] } : {}),
    },
    twitter: {
      card: metadataBase ? "summary_large_image" : "summary",
      title: fullTitle, description,
      ...(metadataBase ? { images: [image] } : {}),
    },
  };
}
