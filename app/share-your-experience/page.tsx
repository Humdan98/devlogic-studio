import type { Metadata } from "next";
import "@/styles/about.css";
import "@/styles/services.css";
import "@/styles/testimonial.css";
import "@/styles/theme.css";
import PageShell from "@/components/layout/PageShell";
import { siteChrome } from "@/components/layout/nav-config";
import { HeroBg } from "@/components/services/parts";
import TestimonialForm from "@/components/testimonials/TestimonialForm";

// Private page: shared by direct link with past clients only.
// Not in any menu, not in the sitemap, and kept out of search engines
// (meta robots here + an X-Robots-Tag header in vercel.json).
export const metadata: Metadata = {
  title: "Share Your Experience | Dev Logic Studio",
  description: "Worked with Dev Logic Studio? Tell us how it went.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

const POINTS = [
  {
    title: "Takes about three minutes",
    text: "A few honest sentences are perfect. There's no right or wrong way to write it.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Your email stays private",
    text: "We only use it if we need to check something with you. It's never shown anywhere.",
    icon: (
      <>
        <rect x="5" y="10.5" width="14" height="9.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  {
    title: "Reviewed before it goes live",
    text: "Nothing is published automatically. We read every submission and only use it with your permission.",
    icon: (
      <>
        <path d="M12 3l7 3v5.5c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M9 12l2.2 2.2L15.5 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
];

export default function ShareYourExperience() {
  return (
    <PageShell chrome={siteChrome({ contactHref: "/#contact" })} footer="site">
      <section className="hero svc-hero hub-hero tf-hero">
        <HeroBg />
        <div className="container svc-hero__layout">
          <div className="svc-hero__copy">
            <p className="kicker" data-aos="fade-up">
              <span className="kicker__index">✦</span> <span className="kicker__line" /> <span>Client feedback</span>
            </p>
            <h1 className="svc-hero__title" data-aos="fade-up" data-aos-delay="60">
              How was it working <em>with us?</em>
            </h1>
            <p className="svc-hero__lead" data-aos="fade-up" data-aos-delay="120">
              If we&apos;ve built, fixed or looked after a website for you, we&apos;d love to hear how it went.
              Your words help us get better, and they help other business owners decide if we&apos;re the right fit.
            </p>
          </div>
        </div>
      </section>

      <section className="section svc-contact tf-section" id="share">
        <div className="container">
          <div className="contact__grid">
            <div className="contact__info" data-aos="fade-up">
              <h2 className="svc-contact__title">Thank you for taking a moment</h2>
              <p className="section-sub section-sub--left">
                Most of our work comes from people who heard about us from someone else. A short, honest testimonial
                from you is one of the most helpful things for a small studio like ours.
              </p>
              <ul className="contact__details">
                {POINTS.map((p) => (
                  <li key={p.title}>
                    <span className="contact__icon">
                      <svg viewBox="0 0 24 24" fill="none">{p.icon}</svg>
                    </span>
                    <div><strong>{p.title}</strong><span>{p.text}</span></div>
                  </li>
                ))}
              </ul>
            </div>

            <div data-aos="fade-up" data-aos-delay="100">
              <TestimonialForm />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
