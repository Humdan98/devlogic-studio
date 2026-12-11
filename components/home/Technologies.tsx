// Homepage — technologies section (markup carried over from the original index.html)
export default function Technologies() {
  return (
    <section className="tech" id="technologies">
      <div className="container">
        <div className="tech-top" data-aos="fade-up">
          <div className="tech-top__left">
            <p className="eyebrow">
              <span className="eyebrow__dot" />
              Our Stack
            </p>
            <h2 className="section-title">
              Built on technology
              <br />
              you can trust
            </h2>
          </div>
          <p className="tech-top__desc">
            We choose the right tool for every job — no vendor lock-in, no one-size-fits-all approach. Here's what powers our builds.
          </p>
        </div>
        <div className="tech-bento" data-aos="fade-up" data-aos-delay="100">
          <div className="tech-bento__card tech-bento__card--cms">
            <div className="tech-bento__label">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 5h16M4 9h16M4 13h10M4 17h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              {" "}CMS Platforms
            </div>
            <div className="tech-bento__items">
              <div className="tb-item">
                <span className="tb-item__icon">📝</span>
                <span>WordPress</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🛍️</span>
                <span>Shopify</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🛒</span>
                <span>WooCommerce</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🟠</span>
                <span>Joomla</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🟣</span>
                <span>Magento</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🌐</span>
                <span>Wix</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🌐</span>
                <span>Drupal</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🌐</span>
                <span>Total CMS</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🌐</span>
                <span>JuiceBox</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🌐</span>
                <span>Squarespace</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🌐</span>
                <span>Strapi</span>
              </div>
            </div>
            <span className="tech-bento__bg-num" aria-hidden="true">01</span>
          </div>
          <div className="tech-bento__card tech-bento__card--fw">
            <div className="tech-bento__label">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M8 9l-5 3 5 3M16 9l5 3-5 3M13 5l-2 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {" "}JS Frameworks
            </div>
            <div className="tech-bento__items">
              <div className="tb-item">
                <span className="tb-item__icon">⚛️</span>
                <span>React</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🟢</span>
                <span>Vue.js</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">▲</span>
                <span>Nuxt.js</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🟢</span>
                <span>Express.js</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">💛</span>
                <span>JavaScript</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🧱</span>
                <span>HTML5</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🎨</span>
                <span>CSS3</span>
              </div>
            </div>
            <span className="tech-bento__bg-num" aria-hidden="true">02</span>
          </div>
          <div className="tech-bento__card tech-bento__card--db">
            <div className="tech-bento__label">
              <svg viewBox="0 0 24 24" fill="none">
                <ellipse cx="12" cy="5" rx="9" ry="3" stroke="currentColor" strokeWidth="1.6" />
                <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              {" "}Backend &amp; Databases
            </div>
            <div className="tech-bento__items">
              <div className="tb-item">
                <span className="tb-item__icon">🐘</span>
                <span>PHP</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">⚙️</span>
                <span>Node.js</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🐍</span>
                <span>Python</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🗄️</span>
                <span>MySQL</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🍃</span>
                <span>MongoDB</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🔗</span>
                <span>REST APIs</span>
              </div>
              <div className="tb-item">
                <span className="tb-item__icon">🔐</span>
                <span>Security</span>
              </div>
            </div>
            <span className="tech-bento__bg-num" aria-hidden="true">03</span>
          </div>
          <div className="tech-bento__card tech-bento__card--stat">
            <span className="tech-bento__stat-num">12+</span>
            {" "}
            <span className="tech-bento__stat-label">Technologies mastered across every project we ship</span>
          </div>
        </div>
      </div>
    </section>
  );
}
