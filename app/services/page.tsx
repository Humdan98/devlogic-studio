import "@/styles/about.css";
import "@/styles/services.css";
import "@/styles/theme.css";
import PageShell from "@/components/layout/PageShell";
import { siteChrome } from "@/components/layout/nav-config";
import { ServiceContact } from "@/components/ContactForm";
import HubPage from "@/components/services/HubPage";
import { JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/services/");

export default function ServicesHub() {
  return (
    <>
      <JsonLd route="/services/" />
      <PageShell chrome={siteChrome({ active: "services", hubIsCurrent: true })} footer="site" serviceScripts>
        <HubPage />
        <ServiceContact
          heading="Not sure which service you need?"
          body="That's fine. Tell us what you're trying to do and we'll point you in the right direction, even if that means a smaller project than you expected."
        />
      </PageShell>
    </>
  );
}
