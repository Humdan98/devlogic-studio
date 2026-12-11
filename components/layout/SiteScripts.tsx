"use client";

import { useEffect } from "react";
import { initSite } from "@/lib/legacy/site.js";
import { initServices } from "@/lib/legacy/services.js";

/**
 * Starts the site's interactive behaviour once the static HTML has hydrated.
 * Pages are full page loads (plain <a> links, like the original site), so this
 * runs once per page, exactly as the old <script> tags did.
 */
export default function SiteScripts({ services = false }: { services?: boolean }) {
  useEffect(() => {
    initSite();
    if (services) initServices();
  }, [services]);
  return null;
}
