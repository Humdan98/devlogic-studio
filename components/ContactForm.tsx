import { BUDGETS, SERVICE_OPTIONS } from "@/data/form";

interface Props {
  /** pre-selected service (service pages) */
  selected?: string;
  /** id prefix so two forms never clash: "cf" homepage, "sf" other pages */
  idPrefix?: string;
}

/**
 * Contact form. Sending (validation + Web3Forms) is handled by the site script,
 * which finds every `.js-contact-form`.
 */
export default function ContactForm({ selected, idPrefix = "cf" }: Props) {
  const id = (f: string) => `${idPrefix}-${f}`;
  return (
    <form className="contact__form js-contact-form" data-aos="fade-up" data-aos-delay="100" noValidate>
      {/* spam trap: real people never see or fill this */}
      <input type="checkbox" name="botcheck" className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="form-row">
        <div className="field">
          <label htmlFor={id("name")}>Your name</label>
          <input type="text" id={id("name")} name="name" autoComplete="name" required />
          <span className="field__error" data-error-for="name" />
        </div>
        <div className="field">
          <label htmlFor={id("email")}>Email</label>
          <input type="email" id={id("email")} name="email" autoComplete="email" required />
          <span className="field__error" data-error-for="email" />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor={id("service")}>What do you need?</label>
          <select id={id("service")} name="service" required defaultValue={selected ?? ""}>
            <option value="" disabled>Pick a service</option>
            {SERVICE_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <span className="field__error" data-error-for="service" />
        </div>
        <div className="field">
          <label htmlFor={id("budget")}>Budget <small>(optional)</small></label>
          <select id={id("budget")} name="budget" defaultValue="">
            <option value="">Prefer not to say</option>
            {BUDGETS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <span className="field__error" data-error-for="budget" />
        </div>
      </div>
      <div className="field">
        <label htmlFor={id("website")}>Current website <small>(optional)</small></label>
        <input type="text" id={id("website")} name="website" inputMode="url" placeholder="yourbusiness.com" />
        <span className="field__error" data-error-for="website" />
      </div>
      <div className="field">
        <label htmlFor={id("message")}>Tell us about your project</label>
        <textarea id={id("message")} name="message" rows={5} required placeholder="What are you trying to build or fix? Any deadline?" />
        <span className="field__error" data-error-for="message" />
      </div>

      <button type="submit" className="btn btn--primary btn--block ripple">
        <span className="btn__label">Send Message</span>
        <span className="btn__spinner" aria-hidden="true" />
      </button>
      <p className="form-note">We reply within one business day. No spam, no sales pressure. See our <a href="/privacy/">privacy policy</a>.</p>

      <div className="form-success" role="status" aria-live="polite">
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 12.5l3 3 5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="form-success__text">Thanks! Your message is on its way. We&apos;ll reply within one business day.</span>
      </div>
    </form>
  );
}

/** Contact section used at the bottom of service, hub and about pages. */
export function ServiceContact({ selected, heading, body }: { selected?: string; heading: string; body: string }) {
  return (
    <section className="contact svc-contact" id="contact">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__info" data-aos="fade-up">
            <h2 className="svc-contact__title">{heading}</h2>
            <p className="section-sub section-sub--left">{body}</p>
            <ul className="contact__details">
              <li>
                <span className="contact__icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 4h16v16H4V4z" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M4 5l8 7 8-7" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
                <div><strong>Email us directly</strong><span><a href="mailto:hello@devlogicstudio.com">hello@devlogicstudio.com</a></span></div>
              </li>
              <li>
                <span className="contact__icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
                <div><strong>Fast replies</strong><span>Within one business day</span></div>
              </li>
            </ul>
            <p className="contact__alt">Prefer to hire through Upwork? <a href="https://www.upwork.com/freelancers/hamdanzafar" target="_blank" rel="noopener noreferrer">See my verified profile</a>.</p>
          </div>

          <ContactForm selected={selected} idPrefix="sf" />
        </div>
      </div>
    </section>
  );
}
