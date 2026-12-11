import { SERVICES } from "@/data/services";
import { Arrow } from "@/components/ui/icons";
import { HeroBg, Marquee } from "./parts";

const WORDS = ["Shopify", "WordPress", "WooCommerce", "Magento", "React", "Vue", "UI/UX Design", "Branding", "Maintenance", "Custom Apps", "Figma to HTML", "Speed Optimization"];

/** The /services/ overview page. */
export default function HubPage() {
  return (
    <>
      <section className="hero svc-hero hub-hero">
        <HeroBg />
        <div className="container svc-hero__layout">
          <div className="svc-hero__copy">
            <nav className="crumbs" aria-label="Breadcrumb" data-aos="fade-up">
              <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Services</span>
            </nav>
            <h1 className="svc-hero__title" data-aos="fade-up" data-aos-delay="60">Web development services, <em>engineered for growth</em></h1>
            <p className="svc-hero__lead" data-aos="fade-up" data-aos-delay="120">From Shopify stores and WordPress sites to custom web apps and ongoing support. Pick a service to see exactly what&apos;s included.</p>
          </div>
        </div>
        <Marquee words={WORDS} reverseRow={false} />
      </section>

      <section className="section">
        <div className="container">
          <div className="hub-grid">
            {SERVICES.map((s, i) => (
              <a key={s.slug} className="hub-card" href={`/services/${s.slug}/`} data-aos="fade-up" data-aos-delay={(i % 3) * 70}>
                <img src={`/assets/${s.image}`} alt="" loading="lazy" />
                <h2>{s.name}</h2>
                <p>{s.lead.split(". ")[0]}.</p>
                <span className="hub-card__more">See what&apos;s included <Arrow /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
