import type { Metadata } from "next";
import { SEO, type Route, type PageSeo } from "@/data/seo";

export const SITE_URL = "https://devlogicstudio.com";

/** Next.js metadata for a route, built from data/seo.ts. */
export function pageMetadata(route: Route): Metadata {
  const s: PageSeo = SEO[route];
  const ogType = s.ogType ?? "website";
  const isProfile = ogType === "profile";
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: s.canonical },
    robots: s.robots,
    openGraph: {
      title: s.ogTitle ?? s.title,
      description: s.ogDescription ?? s.description,
      type: ogType,
      url: s.canonical,
      siteName: "Dev Logic Studio",
      images: isProfile ? [{ url: s.ogImage }] : [{ url: s.ogImage, width: 1200, height: 630 }],
    },
    twitter: isProfile ? { card: "summary_large_image" } : { card: "summary_large_image", images: [s.ogImage] },
  };
}

/** Structured data for a route, rendered as <script type="application/ld+json">. */
export function JsonLd({ route }: { route: Route }) {
  const data = (SEO[route] as PageSeo).jsonLd;
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data, null, 2).replace(/</g, "\\u003c") }}
    />
  );
}
