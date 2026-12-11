// Homepage — home section (markup carried over from the original index.html)
export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true">
        <canvas id="circuitCanvas" />
        <div className="hero__grid" />
      </div>
      <div className="container hero__layout">
        <div className="hero__col-main">
          <p className="kicker" data-aos="fade-up">
            <span className="kicker__index">01</span>
            {" "}
            <span className="kicker__line" />
            {" "}
            <span>Web Development &amp; Digital Solutions</span>
          </p>
          <h1 className="hero__title" data-aos="fade-up" data-aos-delay="80">
            <span className="reveal-line">
              <span className="reveal-line__inner">Build Faster.</span>
            </span>
            {" "}
            <span className="reveal-line">
              <span className="reveal-line__inner">
                Grow{" "}
                <em>Smarter.</em>
              </span>
            </span>
            {" "}
            <span className="reveal-line">
              <span className="reveal-line__inner">Scale Better.</span>
            </span>
          </h1>
          <div className="hero__bottom-row" data-aos="fade-up" data-aos-delay="180">
            <p className="hero__subtitle">
              At Dev Logic Studio, we create powerful websites, eCommerce platforms, and custom web applications that help businesses establish a strong digital presence and achieve measurable growth.
            </p>
            <div className="hero__actions">
              <a href="#contact" className="btn btn--primary btn--lg ripple">
                {" "}
                <span>Start Your Project</span>
                {" "}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {" "}
              </a>
              {" "}
              <a href="#services" className="btn btn--ghost btn--lg ripple">
                {" "}
                <span>View Our Services</span>
                {" "}
              </a>
            </div>
          </div>
        </div>
        <aside className="hero__panel" data-aos="fade-up" data-aos-delay="260">
          <div className="hero__panel-head">
            <span className="hero__panel-dot" />
            {" "}
            <span className="hero__panel-dot" />
            {" "}
            <span className="hero__panel-dot" />
            {" "}
            <span className="hero__panel-title">status.devlogic</span>
          </div>
          <div className="hero__panel-body">
            <div className="hero__panel-row">
              <span className="hero__panel-key">uptime</span>
              {" "}
              <span className="hero__panel-val hero__panel-val--ok">100%</span>
            </div>
            <div className="hero__panel-row">
              <span className="hero__panel-key">support</span>
              {" "}
              <span className="hero__panel-val">24/7</span>
            </div>
            <div className="hero__panel-divider" />
            <div className="hero__stat-list">
              <div className="hero__stat-row">
                <span className="hero__stat-num" data-count="100" data-suffix="+">0</span>
                {" "}
                <span className="hero__stat-label">Projects Completed</span>
              </div>
              <div className="hero__stat-row">
                <span className="hero__stat-num" data-count="25" data-suffix="+">0</span>
                {" "}
                <span className="hero__stat-label">Happy Clients</span>
              </div>
              <div className="hero__stat-row">
                <span className="hero__stat-num" data-count="8" data-suffix="+">0</span>
                {" "}
                <span className="hero__stat-label">Years Experience</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
      <div className="hero__ticker" aria-hidden="true">
        <div className="ticker__row">
          <div className="ticker__track ticker__track--left">
            <span>
              Web Development
              <em>✦</em>
            </span>
            <span>
              UI/UX Design
              <em>✦</em>
            </span>
            <span>
              Shopify Stores
              <em>✦</em>
            </span>
            <span>
              WordPress
              <em>✦</em>
            </span>
            <span>
              E-commerce
              <em>✦</em>
            </span>
            <span>
              SEO Optimization
              <em>✦</em>
            </span>
            <span>
              React &amp; Vue
              <em>✦</em>
            </span>
            <span>
              Custom Applications
              <em>✦</em>
            </span>
            <span>
              Branding
              <em>✦</em>
            </span>
            <span>
              Maintenance
              <em>✦</em>
            </span>
            {" "}
            <span>
              Web Development
              <em>✦</em>
            </span>
            <span>
              UI/UX Design
              <em>✦</em>
            </span>
            <span>
              Shopify Stores
              <em>✦</em>
            </span>
            <span>
              WordPress
              <em>✦</em>
            </span>
            <span>
              E-commerce
              <em>✦</em>
            </span>
            <span>
              SEO Optimization
              <em>✦</em>
            </span>
            <span>
              React &amp; Vue
              <em>✦</em>
            </span>
            <span>
              Custom Applications
              <em>✦</em>
            </span>
            <span>
              Branding
              <em>✦</em>
            </span>
            <span>
              Maintenance
              <em>✦</em>
            </span>
          </div>
        </div>
        <div className="ticker__row ticker__row--reverse">
          <div className="ticker__track ticker__track--right">
            <span>
              Performance
              <em>✦</em>
            </span>
            <span>
              WooCommerce
              <em>✦</em>
            </span>
            <span>
              Figma to Code
              <em>✦</em>
            </span>
            <span>
              Plugin Development
              <em>✦</em>
            </span>
            <span>
              Migration
              <em>✦</em>
            </span>
            <span>
              Speed Optimization
              <em>✦</em>
            </span>
            <span>
              Security
              <em>✦</em>
            </span>
            <span>
              PSD to HTML
              <em>✦</em>
            </span>
            <span>
              Landing Pages
              <em>✦</em>
            </span>
            <span>
              API Integration
              <em>✦</em>
            </span>
            {" "}
            <span>
              Performance
              <em>✦</em>
            </span>
            <span>
              WooCommerce
              <em>✦</em>
            </span>
            <span>
              Figma to Code
              <em>✦</em>
            </span>
            <span>
              Plugin Development
              <em>✦</em>
            </span>
            <span>
              Migration
              <em>✦</em>
            </span>
            <span>
              Speed Optimization
              <em>✦</em>
            </span>
            <span>
              Security
              <em>✦</em>
            </span>
            <span>
              PSD to HTML
              <em>✦</em>
            </span>
            <span>
              Landing Pages
              <em>✦</em>
            </span>
            <span>
              API Integration
              <em>✦</em>
            </span>
          </div>
        </div>
      </div>
      <a href="#technologies" className="hero__scroll" aria-label="Scroll down">
        {" "}
        <span />
        {" "}
      </a>
    </section>
  );
}
