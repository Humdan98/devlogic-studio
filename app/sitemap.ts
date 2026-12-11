import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

// About and Resume are noindex pages, so they are deliberately left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-10-28";
  const paths = ["/", "/services/", "/privacy/", ...SERVICES.map((s) => `/services/${s.slug}/`)];
  return paths.map((p) => ({ url: `${SITE_URL}${p}`, lastModified }));
}
