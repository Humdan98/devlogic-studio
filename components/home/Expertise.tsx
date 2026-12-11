// Homepage — expertise section (markup carried over from the original index.html)
export default function Expertise() {
  return (
    <section className="why" id="expertise">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow__dot" />
            Why Dev Logic Studio
          </p>
          <h2 className="section-title">Reasons businesses keep coming back</h2>
          <p className="section-sub">We don't just ship code — we build long-term technical partnerships.</p>
        </div>
        <div className="why-grid">
          <div className="why-card" data-aos="zoom-in" data-aos-delay="0">
            <div className="why-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="9" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6M16 8a3 3 0 110 6M21.5 20c0-2.8-2-5-4.5-5.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <h3>Experienced Team</h3>
            <p>Senior engineers and designers with 8+ years building production software.</p>
          </div>
          <div className="why-card" data-aos="zoom-in" data-aos-delay="60">
            <div className="why-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-1.5L12 2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Custom Solutions</h3>
            <p>No cookie-cutter templates — every build is engineered around your goals.</p>
          </div>
          <div className="why-card" data-aos="zoom-in" data-aos-delay="120">
            <div className="why-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Fast Delivery</h3>
            <p>Streamlined workflows and clear milestones keep your launch on schedule.</p>
          </div>
          <div className="why-card" data-aos="zoom-in" data-aos-delay="180">
            <div className="why-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
                <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <h3>SEO Optimized</h3>
            <p>Built with clean markup and performance baked in from day one.</p>
          </div>
          <div className="why-card" data-aos="zoom-in" data-aos-delay="0">
            <div className="why-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="7" y="2" width="10" height="20" rx="2" stroke="currentColor" strokeWidth="1.6" />
                <path d="M11 18h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <h3>Mobile Responsive</h3>
            <p>Pixel-perfect experiences across phones, tablets, and desktops.</p>
          </div>
          <div className="why-card" data-aos="zoom-in" data-aos-delay="60">
            <div className="why-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 2l7 3v6c0 5-3 8.5-7 11-4-2.5-7-6-7-11V5l7-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Secure Development</h3>
            <p>Security-first practices to protect your data and your customers'.</p>
          </div>
          <div className="why-card" data-aos="zoom-in" data-aos-delay="120">
            <div className="why-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M21 12a9 9 0 11-3-6.7M21 4v5h-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3>Ongoing Support</h3>
            <p>We stay on after launch — monitoring, patching, and improving.</p>
          </div>
          <div className="why-card" data-aos="zoom-in" data-aos-delay="180">
            <div className="why-card__icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 5h16M4 12h16M4 19h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <h3>Transparent Communication</h3>
            <p>Clear timelines, honest pricing, and no surprises along the way.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
