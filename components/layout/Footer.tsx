import { SERVICES } from "@/data/services";
import { UPWORK } from "./nav-config";

type Variant = "home" | "site" | "resume";

interface Props {
  variant: Variant;
  /** "#contact" or "/#contact" for pages without a contact form */
  contactHref?: string;
}

export default function Footer({ variant, contactHref = "#contact" }: Props) {
  const b = variant === "home" ? "" : "/";
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href={`${b}#home`} className="nav__logo">
              <img src="/assets/dev-logic-icon-white-braces.webp" alt="Dev Logic Studio logo" width="70" height="70" />
              {variant === "home" ? (
                <span className="nav__logo-text">
                  Dev Logic <em>Studio</em>
                  <div className="nav__logo-subtext">DIGITAL SOLUTIONS PROVIDERS</div>
                </span>
              ) : (
                <span className="nav__logo-text">Dev Logic <em>Studio</em></span>
              )}
            </a>
            <p>We design and build websites, eCommerce platforms, and custom web applications that help businesses run smoothly and grow with confidence — around the clock.</p>
            <div className="footer__social">
              <a href="https://www.linkedin.com/company/dev-logic-studio/" target="_blank" rel="noopener noreferrer" aria-label="Dev Logic Studio on LinkedIn">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M8 10.5V16M8 7.8v.1M11.5 16v-3.2a2 2 0 014 0V16M11.5 10.5V16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </a>
              <a href={UPWORK} target="_blank" rel="noopener noreferrer" aria-label="Hamdan on Upwork">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M8 9v3.2a2.8 2.8 0 005.6 0V9M13.6 12a2.4 2.4 0 112.4 2.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </a>
              <a href="mailto:hello@devlogicstudio.com" aria-label="Email Dev Logic Studio">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M4 5h16v14H4V5z" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M4 6l8 7 8-7" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4>Services</h4>
            {SERVICES.map((s) => (
              <a key={s.slug} href={`/services/${s.slug}/`}>{s.name}</a>
            ))}
          </div>

          <div className="footer__col">
            <h4>Quick Links</h4>
            <a href={`${b}#home`}>Home</a>
            {variant !== "resume" && <a href="/services/">All Services</a>}
            {variant !== "site" && <a href={`${b}#expertise`}>Why Us</a>}
            {variant === "home" && <a href="#process">Our Process</a>}
            <a href={`${b}#portfolio`}>Portfolio</a>
            <a href={`${b}#testimonials`}>Testimonials</a>
            {variant !== "resume" && <a href={contactHref}>Contact</a>}
          </div>

          <div className="footer__col">
            <h4>Get in Touch</h4>
            <a href="mailto:hello@devlogicstudio.com">hello@devlogicstudio.com</a>
            {variant !== "home" && <a href={UPWORK} target="_blank" rel="noopener noreferrer">Upwork Profile</a>}
            <a href={contactHref}>Request a Quote</a>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© <span id="year" suppressHydrationWarning /> Dev Logic Studio. All rights reserved.</p>
          <div className="footer__legal">
            <a href="/privacy/">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
