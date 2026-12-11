import { SERVICES } from "@/data/services";
import { GridIcon, ServiceIcon } from "@/components/ui/icons";
import type { ChromeOptions } from "./nav-config";

export default function MobileMenu({ o }: { o: ChromeOptions }) {
  const b = o.base;
  const open = Boolean(o.current);
  return (
    <div className="mobile-menu" id="mobileMenu" aria-hidden="true" inert>
      <div className="mobile-menu__inner">
        <span className="mobile-menu__eyebrow">Navigate</span>
        <nav className="mobile-menu__nav" aria-label="Mobile">
          <a href={`${b}#home`}><span className="mobile-menu__num">01</span>Home</a>
          {o.servicesMenu ? (
            <div className="mm-group">
              <div className="mm-group__row">
                <a href={o.servicesHref} aria-current={o.hubIsCurrent ? "page" : undefined}><span className="mobile-menu__num">02</span>Services</a>
                <button className="mm-group__toggle" type="button" aria-expanded={open ? "true" : "false"} aria-controls="mmServices" aria-label="Show all services"><span /></button>
              </div>
              <div className="mm-group__list" id="mmServices" hidden={!open}>
                {SERVICES.map((s) => (
                  <a key={s.slug} className="mm-sub" href={`/services/${s.slug}/`} aria-current={s.slug === o.current ? "page" : undefined}>
                    <span className="mm-sub__ico"><ServiceIcon name={s.icon} /></span>
                    <span className="mm-sub__txt">{s.mmShort}</span>
                  </a>
                ))}
                <a className="mm-sub mm-sub--all" href="/services/">
                  <span className="mm-sub__ico"><GridIcon /></span>
                  <span className="mm-sub__txt">All services</span>
                </a>
              </div>
            </div>
          ) : (
            <a href={o.servicesHref}><span className="mobile-menu__num">02</span>Services</a>
          )}
          <a href={`${b}#expertise`}><span className="mobile-menu__num">03</span>Expertise</a>
          <a href={`${b}#process`}><span className="mobile-menu__num">04</span>Process</a>
          <a href={`${b}#portfolio`}><span className="mobile-menu__num">05</span>Portfolio</a>
          <a href={`${b}#testimonials`}><span className="mobile-menu__num">06</span>Testimonials</a>
          {o.contactLink && <a href={o.contactHref}><span className="mobile-menu__num">07</span>Contact</a>}
        </nav>
        <div className="mobile-menu__foot">
          <a
            href={o.cta.href}
            {...(o.cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="btn btn--primary btn--block"
          >
            {o.cta.label}
          </a>
          <p className="mobile-menu__mail">or email <a href="mailto:hello@devlogicstudio.com">hello@devlogicstudio.com</a></p>
        </div>
      </div>
    </div>
  );
}
