"use client";

import { useRef, useState } from "react";
import { SERVICES } from "@/data/services";
import { BUSINESS_EMAIL, WEB3FORMS_ENDPOINT, WEB3FORMS_KEY } from "@/lib/web3forms";

/*
 * Testimonial form for /share-your-experience/.
 * Separate from the contact form: its own validation, its own Web3Forms subject line.
 * Nothing is published automatically — every submission arrives by email for review.
 */

type FieldName = "name" | "email" | "testimonial" | "consent";
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const SERVICE_CHOICES = [...SERVICES.map((s) => s.name), "More than one service", "Other"];
const MAX_TESTIMONIAL = 2000;
const RATING_WORDS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

function validate(f: HTMLFormElement): Errors {
  const v = (n: string) => ((f.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "").trim();
  const e: Errors = {};
  if (v("name").length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) e.email = "Please enter a valid email address.";
  if (v("testimonial").length < 20) e.testimonial = "Please write at least a couple of sentences (20+ characters).";
  if (!(f.elements.namedItem("consent") as HTMLInputElement).checked)
    e.consent = "Please confirm we may publish your testimonial.";
  return e;
}

function Star() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.8l2.75 5.6 6.15.9-4.45 4.33 1.05 6.12L12 16.87l-5.5 2.88 1.05-6.12L3.1 9.3l6.15-.9L12 2.8z" />
    </svg>
  );
}

export default function TestimonialForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [chars, setChars] = useState(0);

  const err = (n: FieldName) => errors[n];
  const recheck = (n: FieldName) => {
    if (!errors[n] || !formRef.current) return;
    const next = validate(formRef.current);
    setErrors((prev) => ({ ...prev, [n]: next[n] }));
  };

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = ev.currentTarget;
    if ((f.elements.namedItem("botcheck") as HTMLInputElement).checked) return; // spam bot

    const found = validate(f);
    setErrors(found);
    const first = (["name", "email", "testimonial", "consent"] as FieldName[]).find((n) => found[n]);
    if (first) {
      (f.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const v = (n: string) => ((f.elements.namedItem(n) as HTMLInputElement).value ?? "").trim();
    const name = v("name");
    setStatus("sending");
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New testimonial for review: ${name}${rating ? ` (${rating}/5)` : ""}`,
          from_name: "Dev Logic Studio — testimonial form",
          replyto: v("email"),
          botcheck: false,
          form: "Client testimonial (needs review before publishing)",
          name,
          company: v("company") || "Not given",
          email: v("email"),
          service: v("service") || "Not given",
          rating: rating ? `${rating}/5 (${RATING_WORDS[rating]})` : "Not given",
          testimonial: v("testimonial"),
          consent_to_publish: "Yes — agreed to publication on devlogicstudio.com. Email must never be shown publicly.",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error(json.message || "Send failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="contact__form tf-thanks" role="status" aria-live="polite">
        <span className="tf-thanks__icon">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
            <path d="M8 12.5l3 3 5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h2>Thank you — that means a lot</h2>
        <p>Your testimonial has reached us. We read every one personally, and nothing goes on the website until we&apos;ve reviewed it.</p>
        <a href="/" className="btn btn--ghost"><span>Back to the homepage</span></a>
      </div>
    );
  }

  const shown = hover || rating;
  const sending = status === "sending";

  return (
    <form ref={formRef} className="contact__form tf-form" onSubmit={onSubmit} noValidate aria-describedby="tf-intro-note">
      {/* spam trap: hidden from people, bots fill it in */}
      <input type="checkbox" name="botcheck" className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="form-row">
        <div className={`field${err("name") ? " has-error" : ""}`}>
          <label htmlFor="tf-name">Full name</label>
          <input type="text" id="tf-name" name="name" autoComplete="name" required maxLength={80}
            aria-invalid={err("name") ? "true" : "false"} aria-describedby="tf-name-err" onInput={() => recheck("name")} />
          <span className="field__error" id="tf-name-err">{err("name")}</span>
        </div>
        <div className="field">
          <label htmlFor="tf-company">Company / business <small>(optional)</small></label>
          <input type="text" id="tf-company" name="company" autoComplete="organization" maxLength={100} />
          <span className="field__error" />
        </div>
      </div>

      <div className="form-row">
        <div className={`field${err("email") ? " has-error" : ""}`}>
          <label htmlFor="tf-email">Email <small>(private, never shown)</small></label>
          <input type="email" id="tf-email" name="email" autoComplete="email" required maxLength={120}
            aria-invalid={err("email") ? "true" : "false"} aria-describedby="tf-email-err" onInput={() => recheck("email")} />
          <span className="field__error" id="tf-email-err">{err("email")}</span>
        </div>
        <div className="field">
          <label htmlFor="tf-service">Service you received <small>(optional)</small></label>
          <select id="tf-service" name="service" defaultValue="">
            <option value="">Choose a service</option>
            {SERVICE_CHOICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <span className="field__error" />
        </div>
      </div>

      <fieldset className="field tf-rating">
        <legend>Your rating <small>(optional)</small></legend>
        <div className="tf-stars" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={`tf-star${n <= shown ? " is-on" : ""}`} onMouseEnter={() => setHover(n)}>
              <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} />
              <Star />
              <span className="tf-sr">{n} out of 5 stars</span>
            </label>
          ))}
          <span className="tf-stars__word" aria-hidden="true">{shown ? RATING_WORDS[shown] : "Tap a star"}</span>
          {rating > 0 && (
            <button type="button" className="tf-stars__clear" onClick={() => setRating(0)}>Clear</button>
          )}
        </div>
      </fieldset>

      <div className={`field${err("testimonial") ? " has-error" : ""}`}>
        <label htmlFor="tf-testimonial">Your testimonial</label>
        <textarea id="tf-testimonial" name="testimonial" rows={6} required maxLength={MAX_TESTIMONIAL}
          placeholder="What did we work on together? How did it go, and what changed for your business afterwards?"
          aria-invalid={err("testimonial") ? "true" : "false"} aria-describedby="tf-testimonial-err tf-count"
          onInput={(e) => { setChars(e.currentTarget.value.length); recheck("testimonial"); }} />
        <span className="tf-count" id="tf-count">{chars} / {MAX_TESTIMONIAL}</span>
        <span className="field__error" id="tf-testimonial-err">{err("testimonial")}</span>
      </div>

      <div className={`field tf-consent${err("consent") ? " has-error" : ""}`}>
        <label className="tf-check" htmlFor="tf-consent">
          <input type="checkbox" id="tf-consent" name="consent" required
            aria-invalid={err("consent") ? "true" : "false"} aria-describedby="tf-consent-err" onChange={() => recheck("consent")} />
          <span>
            I give Dev Logic Studio permission to publish this testimonial on its website, with my name,
            company and rating. My email address will never be published.
          </span>
        </label>
        <span className="field__error" id="tf-consent-err">{err("consent")}</span>
      </div>

      <button type="submit" className={`btn btn--primary btn--block${sending ? " submitBtn-loading" : ""}`} disabled={sending}>
        <span className="btn__label">{sending ? "Sending…" : "Submit Testimonial"}</span>
        <span className="btn__spinner" aria-hidden="true" />
      </button>

      <div className={`form-success is-error${status === "error" ? " is-visible" : ""}`} role="alert" aria-live="assertive">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 7v6M12 16.5v.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span className="form-success__text">
          {status === "error" ? <>Sorry, that didn&apos;t send. Please try again, or email it to <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>.</> : null}
        </span>
      </div>

      <p className="form-note" id="tf-intro-note">
        We review every submission before anything is published. See our <a href="/privacy/">privacy policy</a>.
      </p>
    </form>
  );
}
