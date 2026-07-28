import type { Metadata } from "next";
import { siteConfig } from "@/constants/site";
import { absoluteUrl } from "@/lib/utils";

interface BuildMetadataArgs {
  title?: string;
  description?: string;
  path?: string;
  /** Explicit OG/Twitter image. When omitted, the file-based default is used. */
  image?: string;
  keywords?: string[];
  type?: "website" | "article";
  noIndex?: boolean;
}

/** Centralised metadata builder for consistent SEO across every page. */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image,
  keywords = [],
  type = "website",
  noIndex = false,
}: BuildMetadataArgs = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} — ${siteConfig.tagline}`;
  const url = absoluteUrl(path);
  const images = image
    ? [{ url: absoluteUrl(image), width: 1200, height: 630 }]
    : undefined;

  return {
    title: fullTitle,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image ? { images: [absoluteUrl(image)] } : {}),
      creator: "@giftgallery",
    },
  };
}
