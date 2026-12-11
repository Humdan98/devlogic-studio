import "@/styles/about.css";
import "@/styles/services.css";
import "@/styles/theme.css";
import PageShell from "@/components/layout/PageShell";
import { siteChrome } from "@/components/layout/nav-config";
import PrivacyContent from "@/components/legal/PrivacyContent";
import { JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/privacy/");

export default function PrivacyPage() {
  return (
    <>
      <JsonLd route="/privacy/" />
      <PageShell chrome={siteChrome({ contactHref: "/#contact" })} footer="site" serviceScripts>
        <PrivacyContent />
      </PageShell>
    </>
  );
}
