// Homepage — contact section (markup carried over from the original index.html)
export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__info" data-aos="fade-up">
            <p className="kicker">
              <span className="kicker__index">09</span>
              <span className="kicker__line" />
              <span>Let's Talk</span>
            </p>
            <h2 className="section-title">Start your project today</h2>
            <p className="section-sub section-sub--left">
              Tell us a little about what you're building and we'll get back to you within one business day with next steps.
            </p>
            <ul className="contact__details">
              <li>
                <span className="contact__icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 4h16v16H4V4z" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M4 5l8 7 8-7" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
                <div>
                  <strong>Email us</strong>
                  <span>
                    <a href="mailto:hello@devlogicstudio.com">hello@devlogicstudio.com</a>
                  </span>
                </div>
              </li>
              <li>
                <span className="contact__icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <strong>Support</strong>
                  <span>Available 24/7</span>
                </div>
              </li>
            </ul>
            <p className="contact__alt">
              Prefer to hire through Upwork?{" "}
              <a href="https://www.upwork.com/freelancers/hamdanzafar" target="_blank" rel="noopener noreferrer">See my verified profile</a>
              .
            </p>
          </div>
          <form className="contact__form js-contact-form" data-aos="fade-up" data-aos-delay="100" noValidate>
            {" "}
            <input type="checkbox" name="botcheck" className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="form-row">
              <div className="field">
                <label htmlFor="cf-name">Your name</label>
                {" "}
                <input type="text" id="cf-name" name="name" autoComplete="name" required />
                {" "}
                <span className="field__error" data-error-for="name" />
              </div>
              <div className="field">
                <label htmlFor="cf-email">Email</label>
                {" "}
                <input type="email" id="cf-email" name="email" autoComplete="email" required />
                {" "}
                <span className="field__error" data-error-for="email" />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="cf-service">What do you need?</label>
                {" "}
                <select id="cf-service" name="service" required defaultValue="">
                  {" "}
                  <option value="" disabled>Pick a service</option>
                  {" "}
                  <option>Shopify Development</option>
                  {" "}
                  <option>WordPress Development</option>
                  {" "}
                  <option>E-commerce Development</option>
                  {" "}
                  <option>Website Development</option>
                  {" "}
                  <option>UI/UX &amp; Website Design</option>
                  {" "}
                  <option>Website Maintenance</option>
                  {" "}
                  <option>Custom Web Development</option>
                  {" "}
                  <option>Not sure yet</option>
                  {" "}
                </select>
                {" "}
                <span className="field__error" data-error-for="service" />
              </div>
              <div className="field">
                <label htmlFor="cf-budget">
                  Budget{" "}
                  <small>(optional)</small>
                </label>
                {" "}
                <select id="cf-budget" name="budget" defaultValue="">
                  {" "}
                  <option value="">Prefer not to say</option>
                  {" "}
                  <option>Under $1,000</option>
                  {" "}
                  <option>$1,000 – $3,000</option>
                  {" "}
                  <option>$3,000 – $7,000</option>
                  {" "}
                  <option>$7,000+</option>
                  {" "}
                  <option>Not sure yet</option>
                  {" "}
                </select>
                {" "}
                <span className="field__error" data-error-for="budget" />
              </div>
            </div>
            <div className="field">
              <label htmlFor="cf-website">
                Current website{" "}
                <small>(optional)</small>
              </label>
              {" "}
              <input type="text" id="cf-website" name="website" inputMode="url" placeholder="yourbusiness.com" />
              {" "}
              <span className="field__error" data-error-for="website" />
            </div>
            <div className="field">
              <label htmlFor="cf-message">Tell us about your project</label>
              {" "}
              <textarea id="cf-message" name="message" rows={5} required placeholder="What are you trying to build or fix? Any deadline?" />
              {" "}
              <span className="field__error" data-error-for="message" />
            </div>
            <button type="submit" className="btn btn--primary btn--block ripple">
              {" "}
              <span className="btn__label">Send Message</span>
              {" "}
              <span className="btn__spinner" aria-hidden="true" />
              {" "}
            </button>
            <p className="form-note">
              We reply within one business day. No spam, no sales pressure. See our{" "}
              <a href="/privacy/">privacy policy</a>
              .
            </p>
            <div className="form-success" role="status" aria-live="polite">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
                <path d="M8 12.5l3 3 5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {" "}
              <span className="form-success__text">Thanks! Your message is on its way. We'll reply within one business day.</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
