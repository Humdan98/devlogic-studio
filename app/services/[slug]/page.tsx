import "@/styles/about.css";
import "@/styles/services.css";
import "@/styles/theme.css";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import { siteChrome } from "@/components/layout/nav-config";
import { ServiceContact } from "@/components/ContactForm";
import ServicePage from "@/components/services/ServicePage";
import { SERVICES, SERVICE_BY_SLUG } from "@/data/services";
import type { Route } from "@/data/seo";
import { JsonLd, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  return pageMetadata(`/services/${slug}/` as Route);
}

export default async function ServiceRoute({ params }: Params) {
  const { slug } = await params;
  const s = SERVICE_BY_SLUG[slug];
  if (!s) notFound();
  return (
    <>
      <JsonLd route={`/services/${slug}/` as Route} />
      <PageShell chrome={siteChrome({ active: "services", current: s.slug })} footer="site" serviceScripts>
        <ServicePage s={s} />
        <ServiceContact
          selected={s.name}
          heading={`Ready to talk about your ${s.ctaName}?`}
          body="Tell us what you're working on and we'll get back to you within one business day with honest advice and next steps. No pressure, no sales pitch."
        />
      </PageShell>
    </>
  );
}
