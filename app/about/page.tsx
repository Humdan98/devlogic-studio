import "@/styles/about.css";
import "@/styles/services.css";
import "@/styles/theme.css";
import PageShell from "@/components/layout/PageShell";
import { siteChrome } from "@/components/layout/nav-config";
import { ServiceContact } from "@/components/ContactForm";
import AboutContent from "@/components/about/AboutContent";
import { JsonLd, pageMetadata } from "@/lib/seo";

// noindex, follow — kept out of Google and out of the sitemap (owner's choice).
export const metadata = pageMetadata("/about/");

export default function AboutPage() {
  return (
    <>
      <JsonLd route="/about/" />
      <PageShell chrome={siteChrome()} footer="site" serviceScripts>
        <AboutContent />
        <ServiceContact
          heading="Tell us about your project"
          body="Whether it's a new store, a redesign or a few fixes, send a quick message and you'll hear back from me within one business day."
        />
      </PageShell>
    </>
  );
}
