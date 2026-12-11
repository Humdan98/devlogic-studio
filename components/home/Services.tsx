// Homepage — services section (markup carried over from the original index.html)
export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow__dot" />
            What We Do
          </p>
          <h2 className="section-title">Services engineered for growth</h2>
          <p className="section-sub">
            From the first wireframe to ongoing support, we cover every layer of your digital presence.
          </p>
        </div>
        <div className="services-grid">
          <article className="service-card" data-aos="fade-up" data-aos-delay="0">
            <div className="service-card__media">
              <img src="/assets/web-development-v2.webp" alt="Developer writing code on a laptop" loading="lazy" />
            </div>
            <div className="service-card__glow" />
            <div className="service-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M3 12h4l3 9 4-18 3 9h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Web Development</h3>
            <p>Custom-built, high-performance websites tailored to your business goals.</p>
            <ul className="service-card__list">
              <li>CMS Development</li>
              <li>WordPress &amp; Joomla</li>
              <li>Magento &amp; Drupal</li>
              <li>Wix Development</li>
              <li>React &amp; Vue Development</li>
              <li>Custom Websites</li>
            </ul>
            <a href="/services/web-development/" className="service-card__more">
              Learn more about Web Development{" "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="service-card" data-aos="fade-up" data-aos-delay="80">
            <div className="service-card__media">
              <img src="/assets/ecomerce-store.webp" alt="Online shopping and e-commerce checkout experience" loading="lazy" />
            </div>
            <div className="service-card__glow" />
            <div className="service-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M3 6h18M3 6l1.5 12a2 2 0 002 2h11a2 2 0 002-2L21 6M8 10v6M16 10v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>E-commerce Solutions</h3>
            <p>Conversion-focused online stores that turn visitors into customers.</p>
            <ul className="service-card__list">
              <li>Shopify Development</li>
              <li>WooCommerce</li>
              <li>Magento Stores</li>
              <li>Product Management</li>
              <li>Store Optimization</li>
              <li>SEO Optimization</li>
            </ul>
            <a href="/services/ecommerce-development/" className="service-card__more">
              Learn more about E-commerce Solutions{" "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="service-card" data-aos="fade-up" data-aos-delay="160">
            <div className="service-card__media">
              <img src="/assets/design-services.webp" alt="UI/UX designer sketching wireframes and branding concepts" loading="lazy" />
            </div>
            <div className="service-card__glow" />
            <div className="service-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="13.5" cy="6.5" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                <path d="M16 9.5l-9.5 9.5M3 21l4-1 9-9-3-3-9 9-1 4z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Design Services</h3>
            <p>Distinct visual identities and interfaces people actually enjoy using.</p>
            <ul className="service-card__list">
              <li>UI/UX Design</li>
              <li>Logo Design</li>
              <li>Branding</li>
              <li>Mobile App Design</li>
              <li>Graphic Design</li>
              <li>Email Templates</li>
            </ul>
            <a href="/services/website-design/" className="service-card__more">
              Learn more about Design Services{" "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="service-card" data-aos="fade-up" data-aos-delay="240">
            <div className="service-card__media">
              <img src="/assets/maitainence.webp" alt="Server room representing website hosting and maintenance" loading="lazy" />
            </div>
            <div className="service-card__glow" />
            <div className="service-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Website Maintenance</h3>
            <p>Keeping your site fast, secure, and online — every single day.</p>
            <ul className="service-card__list">
              <li>Website Migration</li>
              <li>Bug Fixing</li>
              <li>Malware Removal</li>
              <li>Hosting Management</li>
              <li>Performance Optimization</li>
              <li>Security Monitoring</li>
            </ul>
            <a href="/services/website-maintenance/" className="service-card__more">
              Learn more about Website Maintenance{" "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="service-card" data-aos="fade-up" data-aos-delay="0">
            <div className="service-card__media">
              <img src="/assets/wordpress.webp" alt="Developer customizing a WordPress site theme" loading="lazy" />
            </div>
            <div className="service-card__glow" />
            <div className="service-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
                <path d="M12 7a5 5 0 010 10M12 7a5 5 0 000 10" stroke="currentColor" strokeWidth="1.7" />
              </svg>
            </div>
            <h3>WordPress Expertise</h3>
            <p>Deep WordPress know-how — from theming to enterprise-grade speed.</p>
            <ul className="service-card__list">
              <li>Custom Themes</li>
              <li>Plugin Development</li>
              <li>WooCommerce Integration</li>
              <li>Speed Optimization</li>
              <li>SEO Improvements</li>
              <li>Site Consultation</li>
            </ul>
            <a href="/services/wordpress-development/" className="service-card__more">
              Learn more about WordPress Expertise{" "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="service-card" data-aos="fade-up" data-aos-delay="80">
            <div className="service-card__media">
              <img src="/assets/shopify-dev.webp" alt="Shopping bags representing a Shopify storefront build" loading="lazy" />
            </div>
            <div className="service-card__glow" />
            <div className="service-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M6 2l1 4h10l1-4M4 8h16l-1.5 11a2 2 0 01-2 1.8H7.5a2 2 0 01-2-1.8L4 8z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Shopify Expertise</h3>
            <p>Storefronts built to sell, styled to match your brand precisely.</p>
            <ul className="service-card__list">
              <li>Custom Themes</li>
              <li>Shopify Redesign</li>
              <li>Product Listings</li>
              <li>Custom Sections</li>
              <li>Optimization</li>
              <li>Consultation</li>
            </ul>
            <a href="/services/shopify-development/" className="service-card__more">
              Learn more about Shopify Expertise{" "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="service-card service-card--wide" data-aos="fade-up" data-aos-delay="160">
            <div className="service-card__media">
              <img src="/assets/custom-development.webp" alt="Close-up of custom application code on screen" loading="lazy" />
            </div>
            <div className="service-card__glow" />
            <div className="service-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M8 9l-5 3 5 3M16 9l5 3-5 3M13 5l-2 14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Custom Development</h3>
            <p>When off-the-shelf isn't enough, we build it from scratch.</p>
            <ul className="service-card__list service-card__list--wide">
              <li>HTML5 / CSS3</li>
              <li>JavaScript</li>
              <li>React</li>
              <li>PHP</li>
              <li>PSD to HTML</li>
              <li>Figma to HTML</li>
              <li>Custom Applications</li>
            </ul>
            <a href="/services/custom-web-development/" className="service-card__more">
              Learn more about Custom Development{" "}
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
        </div>
        <div className="services-all" data-aos="fade-up">
          <a href="/services/" className="btn btn--ghost btn--lg ripple">
            <span>View All Services</span>
          </a>
        </div>
      </div>
    </section>
  );
}
