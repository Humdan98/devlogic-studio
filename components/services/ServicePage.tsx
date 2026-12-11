import { SERVICE_BY_SLUG, SERVICE_STEPS, type Service } from "@/data/services";
import { TESTIMONIALS } from "@/data/testimonials";
import { highlight } from "@/lib/highlight";
import { Arrow, Check, Cross, ServiceIcon } from "@/components/ui/icons";
import { BrowserFrame, Flow, HeroBg, Marquee } from "./parts";


function Ide({ s }: { s: Service }) {
  const lines = highlight(s.extra.code).split("\n");
  return (
    <figure className="ide" data-aos="fade-up" data-aos-delay="220" aria-label={`Example code from a ${s.name} project`}>
      <div className="ide__bar">
        <i /><i /><i />
        <span className="ide__tab"><span className="ide__tab-ico"><ServiceIcon name={s.icon} /></span>{s.extra.file}</span>
      </div>
      <pre className="ide__code" id="ideCode"><code>{lines.map((l, i) => (
        <span key={i} className="ide__ln"><i>{i + 1}</i><span dangerouslySetInnerHTML={{ __html: l || " " }} /></span>
      ))}</code></pre>
      <figcaption className="ide__status"><span className="ide__ok" /><span id="ideStatus">{s.extra.status}</span><span className="ide__brand">devlogic</span></figcaption>
    </figure>
  );
}

export default function ServicePage({ s }: { s: Service }) {
  const t = TESTIMONIALS[s.extra.testimonial];
  const f = s.features;
  const pr = s.projects;
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero svc-hero">
        <HeroBg />

        <div className="container svc-hero__layout">
          <div className="svc-hero__copy">
            <nav className="crumbs" aria-label="Breadcrumb" data-aos="fade-up">
              <a href="/">Home</a><span aria-hidden="true">/</span>
              {" "}
              <a href="/services/">Services</a><span aria-hidden="true">/</span>
              {" "}
              <span aria-current="page">{s.name}</span>
            </nav>
            <h1 className="svc-hero__title" data-aos="fade-up" data-aos-delay="60" dangerouslySetInnerHTML={{ __html: s.h1Html }} />
            <p className="svc-hero__lead" data-aos="fade-up" data-aos-delay="120">{s.lead}</p>
            <div className="svc-hero__actions" data-aos="fade-up" data-aos-delay="160">
              <a href="#contact" className="btn btn--primary btn--lg ripple"><span>Get a Free Quote</span><Arrow /></a>
              {" "}
              <a href="#work" className="btn btn--ghost btn--lg ripple"><span>See Our Work</span></a>
            </div>
            <div className="svc-hero__stats" data-aos="fade-up" data-aos-delay="200">
              {s.stats.map(([a, b]) => (
                <div key={a} className="svc-stat"><strong>{a}</strong><span>{b}</span></div>
              ))}
            </div>
          </div>

          <Ide s={s} />
        </div>

        <Marquee words={s.extra.marquee} />
      </section>

      {/* ============ PROBLEM → FIX ============ */}
      <section className="section svc-fix">
        <div className="container">
          <div className="svc-head svc-head--split" data-aos="fade-up">
            <h2>{s.introH2}</h2>
            <div className="svc-head__copy">
              {s.intro.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>

          <div className="fix-table">
            <div className="fix-table__head" aria-hidden="true">
              <span>What&apos;s going wrong</span>
              {" "}
              <span>What we do about it</span>
            </div>
            {s.pains.map(([pt, pd], i) => (
              <div key={pt} className="fix-row" data-aos="fade-up" data-aos-delay={i * 60}>
                <div className="fix-row__bad"><span className="fix-ico fix-ico--bad"><Cross /></span><div><strong>{pt}</strong><p>{pd[0].toUpperCase() + pd.slice(1)}</p></div></div>
                <div className="fix-row__good"><span className="fix-ico fix-ico--good"><Check /></span><p>{s.extra.fixes[i]}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHAT'S INCLUDED ============ */}
      <section className="section svc-included" id="included">
        <div className="container">
          <div className="svc-head" data-aos="fade-up">
            <h2>Everything included in our {s.name} service</h2>
          </div>
          <div className="bento">
            <article className="bento__item bento__item--hero" data-aos="fade-up">
              <img src={`/assets/${s.image}`} alt="" loading="lazy" />
              <div className="bento__body">
                <span className="bento__icon"><ServiceIcon name={s.icon} /></span>
                <h3>{f[0][0]}</h3>
                <p>{f[0][1]}</p>
              </div>
            </article>
            <article className="bento__item" data-aos="fade-up" data-aos-delay="60"><h3>{f[1][0]}</h3><p>{f[1][1]}</p></article>
            <article className="bento__item" data-aos="fade-up" data-aos-delay="120"><h3>{f[2][0]}</h3><p>{f[2][1]}</p></article>
            <article className="bento__item" data-aos="fade-up" data-aos-delay="60"><h3>{f[3][0]}</h3><p>{f[3][1]}</p></article>
            <article className="bento__item" data-aos="fade-up" data-aos-delay="120"><h3>{f[4][0]}</h3><p>{f[4][1]}</p></article>
            <article className="bento__item bento__item--gold" data-aos="fade-up"><h3>{f[5][0]}</h3><p>{f[5][1]}</p></article>
            <a className="bento__item bento__item--ask" href="#contact" data-aos="fade-up" data-aos-delay="60">
              <h3>Need something that&apos;s not listed?</h3>
              <p>Tell us what you&apos;re trying to do. If it&apos;s on the web, there&apos;s a good chance we&apos;ve built something like it.</p>
              <span className="bento__link">Ask us a question <Arrow /></span>
            </a>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIAL ============ */}
      <section className="quote-band">
        <div className="container quote-band__inner">
          <svg className="quote-band__mark" viewBox="0 0 64 48" aria-hidden="true">
            <path d="M0 48V28C0 12 8 2 26 0l3 7C19 10 15 15 15 22h11v26H0zm35 0V28C35 12 43 2 61 0l3 7C54 10 50 15 50 22h11v26H35z" fill="currentColor" />
          </svg>
          <blockquote data-aos="fade-up">
            <p>{t.quote}</p>
            <footer><strong>{t.name}</strong><span>{t.role} · verified Upwork review</span></footer>
          </blockquote>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="section svc-process">
        <div className="container">
          <div className="svc-head svc-head--center" data-aos="fade-up">
            <h2>How a project with us works</h2>
            <p>Four steps, no surprises. You always know what&apos;s happening and what&apos;s next.</p>
          </div>
          <Flow steps={SERVICE_STEPS} />
        </div>
      </section>

      {/* ============ WORK ============ */}
      <section className="section svc-work" id="work">
        <div className="container">
          <div className="svc-work__head" data-aos="fade-up">
            <h2 className="outline-title">The <span>Work</span></h2>
            <p>Real sites, live right now. Click any of them and take a look around.</p>
          </div>
          <div className="frames">
            <BrowserFrame project={pr[0]} className="frame--big" />
            <BrowserFrame project={pr[1]} delay={80} />
            <BrowserFrame project={pr[2]} delay={160} />
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section svc-faq" id="faq">
        <div className="container svc-faq__layout">
          <div className="svc-faq__side" data-aos="fade-up">
            <h2>Questions people usually ask</h2>
            <p>Can&apos;t find your answer? Send us a quick email and you&apos;ll hear back within one business day.</p>
            <a href="mailto:hello@devlogicstudio.com" className="svc-faq__mail">hello@devlogicstudio.com <Arrow /></a>
          </div>
          <div className="faq" data-aos="fade-up" data-aos-delay="80">
            {s.faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ RELATED ============ */}
      <section className="svc-related">
        <div className="container">
          <h2 className="svc-related__title">Often paired with</h2>
          <div className="related">
            {s.related.map((r) => (
              <a key={r} href={`/services/${r}/`}>
                <div><strong>{SERVICE_BY_SLUG[r].name}</strong><small>{SERVICE_BY_SLUG[r].short}</small></div>
                {" "}
                <Arrow />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
