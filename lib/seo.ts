import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

/** Default social preview image (1200x630) in /public. */
export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} - software development company in Satara, Maharashtra`,
};

/** Build an absolute URL from a site-relative path ("/" gives the bare origin). */
export function absoluteUrl(path = "/"): string {
  if (path === "/" || path === "") return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageSeoInput {
  /** Page title WITHOUT the brand suffix (the layout template adds it). */
  title: string;
  description: string;
  /** Site-relative path, e.g. "/about". */
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

/**
 * Consistent per-page metadata: title, description, canonical,
 * Open Graph and Twitter. The social preview image comes from
 * app/opengraph-image.tsx and app/twitter-image.tsx automatically.
 */
export function buildMetadata({
  title,
  description,
  path,
  keywords,
  noIndex,
}: PageSeoInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} | ${siteConfig.shortName}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
