import type { Metadata } from "next";
import "@/styles/about.css";
import "@/styles/services.css";
import "@/styles/theme.css";
import PageShell from "@/components/layout/PageShell";
import { siteChrome } from "@/components/layout/nav-config";
import { HeroBg } from "@/components/services/parts";
import { Arrow } from "@/components/ui/icons";
import { SERVICE_BY_SLUG } from "@/data/services";

export const metadata: Metadata = {
  title: "Page not found | Dev Logic Studio",
  description: "The page you were looking for doesn't exist.",
  robots: { index: false, follow: true },
};

const SUGGESTED = ["shopify-development", "wordpress-development", "custom-web-development"];

/** 404 page, built only from the site's existing components and styles. */
export default function NotFound() {
  return (
    <PageShell chrome={siteChrome({ contactHref: "/#contact" })} footer="site">
      <section className="hero svc-hero hub-hero">
        <HeroBg />
        <div className="container svc-hero__layout">
          <div className="svc-hero__copy">
            <p className="kicker" data-aos="fade-up">
              <span className="kicker__index">404</span> <span className="kicker__line" /> <span>Page not found</span>
            </p>
            <h1 className="svc-hero__title" data-aos="fade-up" data-aos-delay="60">This page <em>doesn&apos;t exist</em></h1>
            <p className="svc-hero__lead" data-aos="fade-up" data-aos-delay="120">
              The link may be old or mistyped. Head back to the homepage, or pick one of our services below.
            </p>
            <div className="svc-hero__actions" data-aos="fade-up" data-aos-delay="160">
              <a href="/" className="btn btn--primary btn--lg ripple"><span>Back to Homepage</span><Arrow /></a>{" "}
              <a href="/services/" className="btn btn--ghost btn--lg ripple"><span>See All Services</span></a>
            </div>
          </div>
        </div>
      </section>

      <section className="svc-related">
        <div className="container">
          <h2 className="svc-related__title">Popular services</h2>
          <div className="related">
            {SUGGESTED.map((slug) => (
              <a key={slug} href={`/services/${slug}/`}>
                <div><strong>{SERVICE_BY_SLUG[slug].name}</strong><small>{SERVICE_BY_SLUG[slug].short}</small></div>
                <Arrow />
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
