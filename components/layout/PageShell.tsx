import Loader from "./Loader";
import Header from "./Header";
import MobileMenu from "./MobileMenu";
import Footer from "./Footer";
import SiteScripts from "./SiteScripts";
import type { ChromeOptions } from "./nav-config";

interface Props {
  chrome: ChromeOptions;
  footer: "home" | "site" | "resume";
  /** also run the service-page scripts (code editor typing) */
  serviceScripts?: boolean;
  children: React.ReactNode;
}

/** Everything around a page's content: loader, cursor, header, menus, footer and behaviour. */
export default function PageShell({ chrome, footer, serviceScripts = false, children }: Props) {
  return (
    <>
      <Loader />
      <div className="grain" aria-hidden="true" />
      <div className="cursor-ring" id="cursorRing" aria-hidden="true" />
      <div className="cursor-dot" id="cursorDot" aria-hidden="true" />
      <Header o={chrome} />
      <MobileMenu o={chrome} />
      <main id="top" tabIndex={-1}>
        {children}
      </main>
      <Footer variant={footer} contactHref={chrome.contactHref} />
      <a href="#top" className="back-to-top" id="backToTop" aria-label="Back to top">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      <SiteScripts services={serviceScripts} />
    </>
  );
}
