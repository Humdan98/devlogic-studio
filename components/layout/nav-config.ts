// How the header, mobile menu and footer differ from page to page.
// The original site had three flavours (homepage, generated pages, resume);
// these options reproduce each one exactly.

export interface ChromeOptions {
  /** "" on the homepage (links like #process), "/" everywhere else (/#process). */
  base: "" | "/";
  /** Where "Services" points: "#services" on the homepage, "/services/" elsewhere. */
  servicesHref: string;
  /** Show the Services dropdown (desktop) and expandable group (mobile). Off on the resume page. */
  servicesMenu: boolean;
  /** Which top-level link is highlighted. */
  active?: "home" | "services";
  /** Current service slug, highlighted in the menus. */
  current?: string;
  /** Mark the Services link in the mobile menu as the current page (Services hub). */
  hubIsCurrent?: boolean;
  /** Where "Contact" / quote buttons point: "#contact" or "/#contact" (pages without a form). */
  contactHref: string;
  /** Show the Contact link in the nav (not on the resume page). */
  contactLink: boolean;
  cta: { label: string; href: string; external?: boolean };
}

export const UPWORK = "https://www.upwork.com/freelancers/hamdanzafar";

export const HOME_CHROME: ChromeOptions = {
  base: "",
  servicesHref: "#services",
  servicesMenu: true,
  active: "home",
  contactHref: "#contact",
  contactLink: true,
  cta: { label: "Get Free Consultation", href: "#contact" },
};

/** Pages built from the shared template (services, about, privacy). */
export function siteChrome(o: Partial<ChromeOptions> = {}): ChromeOptions {
  const contactHref = o.contactHref ?? "#contact";
  return {
    base: "/",
    servicesHref: "/services/",
    servicesMenu: true,
    contactHref,
    contactLink: true,
    cta: { label: "Get a Free Quote", href: contactHref },
    ...o,
  };
}

export const RESUME_CHROME: ChromeOptions = {
  base: "/",
  servicesHref: "/#services",
  servicesMenu: false,
  contactHref: "/#contact",
  contactLink: false,
  cta: { label: "View Upwork Profile", href: UPWORK, external: true },
};
