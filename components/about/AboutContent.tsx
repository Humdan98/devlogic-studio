import { ABOUT_STEPS, WHY } from "@/data/about";
import { Arrow } from "@/components/ui/icons";
import { BrowserFrame, Flow } from "@/components/services/parts";
import { UPWORK } from "@/components/layout/nav-config";

/** The /about/ page (kept out of search results, not linked from the menus). */
export default function AboutContent() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="about-hero" id="about-top">
        <div className="container about-hero__layout">
          <div className="about-hero__col">
            <nav className="crumbs" aria-label="Breadcrumb" data-aos="fade-up">
              <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">About</span>
            </nav>
            <h1 className="about-hero__title" data-aos="fade-up" data-aos-delay="60">A small studio with <em>senior hands</em> on every project</h1>
            <p className="about-hero__desc" data-aos="fade-up" data-aos-delay="120">
              Dev Logic Studio is run by me, Hamdan Zafar. I&apos;ve spent 8+ years building Shopify, Shopify Plus and WordPress sites, including years leading a team of 8–10 developers. When you work with us, you work with me directly, from the first call to launch and beyond.
            </p>
            <div className="about-hero__actions" data-aos="fade-up" data-aos-delay="160">
              <a href="#contact" className="btn btn--primary btn--lg ripple"><span>Get a Free Quote</span><Arrow /></a>
              {" "}
              <a href="#work" className="btn btn--ghost btn--lg ripple"><span>See Our Work</span></a>
            </div>
            <div className="about-hero__stats" data-aos="fade-up" data-aos-delay="200">
              <div className="about-hero__stat"><strong>8+</strong><span>Years building for the web</span></div>
              <div className="about-hero__stat"><strong>Shopify Plus</strong><span>Main specialty</span></div>
              <div className="about-hero__stat"><strong>1:1</strong><span>You talk to the builder</span></div>
            </div>
          </div>
          <div className="hero-photo" data-aos="fade-up" data-aos-delay="140">
            <img src="/assets/Hamdan-profile.webp" alt="Hamdan Zafar, founder of Dev Logic Studio" />
            <div className="hero-photo__badge"><i /><span>Taking new projects</span></div>
          </div>
        </div>
      </section>

      {/* ============ STORY ============ */}
      <section className="section story" id="story">
        <div className="container">
          <div className="story__grid">
            <div className="story__intro" data-aos="fade-up">
              <p className="story__eyebrow">The story</p>
              <h2 className="story__title">Why I started <em>Dev Logic Studio</em></h2>
              <p>For years I watched good businesses get let down by their websites. Not because the work was hard, but because nobody senior was paying attention to it.</p>
              <p>Big agencies would win the project, then pass it to a junior. Freelancers would disappear halfway through. Either way, the business owner was left chasing updates and paying for fixes.</p>
              <blockquote className="story__quote">
                <p>I wanted to build the studio I&apos;d want to hire: senior work, a clear plan, and one person who actually answers your emails.</p>
                <footer><img src="/assets/Hamdan-profile.webp" alt="" width="40" height="40" loading="lazy" /><span><strong>Hamdan Zafar</strong>Founder &amp; Lead Developer</span></footer>
              </blockquote>
            </div>

            <ol className="story__road" data-aos="fade-up" data-aos-delay="100">
              <li>
                <span className="story__year">2017</span>
                <h3>Learning the craft</h3>
                <p>Started out building WordPress and front-end sites for small businesses, and learned early how much a good website can change things for them.</p>
              </li>
              <li>
                <span className="story__year">2020</span>
                <h3>Leading a team</h3>
                <p>Moved into Shopify and became team lead at TechLeadz IT Solutions in Lahore, running a team of 8–10 developers until 2021 while still writing code every day.</p>
              </li>
              <li>
                <span className="story__year">2022</span>
                <h3>Shopify Plus for US brands</h3>
                <p>Joined C2 Digital, a US agency, building and customising Shopify and Shopify Plus stores for clients across the US.</p>
              </li>
              <li>
                <span className="story__year">Nov 2022</span>
                <h3>Development lead at Kleeq</h3>
                <p>Full-stack web and e-commerce developer and development lead. I own projects end to end: building and customising websites, handling the technical work and turning business requirements into practical solutions, with a focus on quality, performance and functionality.</p>
              </li>
              <li className="is-now">
                <span className="story__year">Today</span>
                <h3>Dev Logic Studio</h3>
                <p>Everything I learned, in one small studio. I lead every project myself, from the first call to launch and the support after.</p>
              </li>
            </ol>
          </div>

          <div className="story__compare" data-aos="fade-up">
            <div className="story__opt">
              <span className="story__opt-label">Big agency</span>
              <p>Senior people pitch, juniors build. You pay for the overhead.</p>
            </div>
            <div className="story__opt">
              <span className="story__opt-label">Solo freelancer</span>
              <p>Cheaper, but no process and no backup if they vanish.</p>
            </div>
            <div className="story__opt story__opt--us">
              <span className="story__opt-label">Dev Logic Studio</span>
              <p>Senior hands on your project, a clear process and fixed quotes, without agency prices.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHY US ============ */}
      <section className="section">
        <div className="container">
          <div className="svc-head svc-head--center" data-aos="fade-up">
            <h2>What working with us looks like</h2>
            <p>No jargon and no surprises. Just good work and straight answers.</p>
          </div>
          <div className="expertise-grid">
            {WHY.map(([t, d], i) => (
              <div key={t} className="expertise-card" data-aos="fade-up" data-aos-delay={(i % 3) * 70}>
                <span className="expertise-card__num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WORK ============ */}
      <section className="section svc-work" id="work">
        <div className="container">
          <div className="svc-work__head" data-aos="fade-up">
            <h2 className="outline-title">The <span>Work</span></h2>
            <p>A few stores we&apos;ve built. They&apos;re live right now, so click through and have a look around.</p>
          </div>
          <div className="frames">
            <BrowserFrame project="humans" className="frame--big" />
            <BrowserFrame project="durapaw" delay={80} />
            <BrowserFrame project="norani" delay={160} />
          </div>
          <p className="about-more" data-aos="fade-up"><a href="/#portfolio">See more projects <Arrow /></a></p>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="section svc-process">
        <div className="container">
          <div className="svc-head svc-head--center" data-aos="fade-up">
            <h2>How a project with us works</h2>
            <p>Four steps, and you always know what&apos;s happening next.</p>
          </div>
          <Flow steps={ABOUT_STEPS} />
        </div>
      </section>

      {/* ============ TRUST ============ */}
      <section className="section about-trust">
        <div className="container">
          <div className="about-trust__box" data-aos="fade-up">
            <div>
              <h2>Want proof before we talk?</h2>
              <p>My Upwork profile has my full work history and client reviews, each one tied to a real, paid job. Have a look, then come back and tell us about your project.</p>
            </div>
            <a href={UPWORK} className="btn btn--ghost btn--lg" target="_blank" rel="noopener noreferrer"><span>See Upwork reviews</span><Arrow /></a>
          </div>
        </div>
      </section>
    </>
  );
}
