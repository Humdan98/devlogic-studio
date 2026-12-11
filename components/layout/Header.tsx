import { SERVICES } from "@/data/services";
import { Chevron, MenuArrow, ServiceIcon } from "@/components/ui/icons";
import type { ChromeOptions } from "./nav-config";

export function Logo({ href, label = true }: { href: string; label?: boolean }) {
  return (
    <a href={href} className="nav__logo" aria-label={label ? "Dev Logic Studio home" : undefined}>
      <div className="nav__logo-wrap">
        <img src="/assets/dev-logic-icon-white-braces.webp" alt="Dev Logic Studio logo" width="70" height="70" />
        <span className="nav__logo-text">
          Dev Logic <em>Studio</em>
          <div className="nav__logo-subtext">DIGITAL SOLUTIONS PROVIDERS</div>
        </span>
      </div>
    </a>
  );
}

function ServicesDropdown({ o }: { o: ChromeOptions }) {
  return (
    <div className="nav__item nav__item--menu">
      <a href={o.servicesHref} className={`nav__link${o.active === "services" ? " is-active" : ""}`}>Services</a>
      <button className="nav__menu-toggle" type="button" aria-expanded="false" aria-controls="navServicesMenu" aria-label="Show services menu">
        <Chevron />
      </button>
      <div className="nav__menu" id="navServicesMenu">
        <div className="nav__menu-panel">
          <div className="nav__menu-grid">
            {SERVICES.map((s) => (
              <a key={s.slug} className="nav__menu-item" href={`/services/${s.slug}/`} aria-current={s.slug === o.current ? "page" : undefined}>
                <span className="nav__menu-ico"><ServiceIcon name={s.icon} /></span>
                <span><strong>{s.name}</strong><small>{s.short}</small></span>
              </a>
            ))}
          </div>
          <a className="nav__menu-all" href="/services/">View all services <MenuArrow /></a>
        </div>
      </div>
    </div>
  );
}

export default function Header({ o }: { o: ChromeOptions }) {
  const b = o.base;
  return (
    <header className="nav" id="nav">
      <div className="nav__inner">
        <Logo href={`${b}#home`} />

        <nav className="nav__links" id="navLinks" aria-label="Primary">
          <a href={`${b}#home`} className={`nav__link${o.active === "home" ? " is-active" : ""}`}>Home</a>
          {o.servicesMenu ? <ServicesDropdown o={o} /> : <a href={o.servicesHref} className="nav__link">Services</a>}
          <a href={`${b}#expertise`} className="nav__link">Expertise</a>
          <a href={`${b}#process`} className="nav__link">Process</a>
          <a href={`${b}#portfolio`} className="nav__link">Portfolio</a>
          <a href={`${b}#testimonials`} className="nav__link">Testimonials</a>
          {o.contactLink && <a href={o.contactHref} className="nav__link">Contact</a>}
        </nav>

        <div className="nav__actions">
          <a
            href={o.cta.href}
            {...(o.cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="btn btn--primary btn--sm"
          >
            <span>{o.cta.label}</span>
          </a>
          <button className="theme-toggle" id="themeToggle" type="button" aria-label="Switch to light mode" title="Switch to light mode" suppressHydrationWarning>
            <svg className="ico-moon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            <svg className="ico-sun" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
              <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <button className="nav__burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
