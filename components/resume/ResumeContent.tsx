// Resume page content (markup carried over from the original resume/index.html)
export default function ResumeContent() {
  return (
    <>
      <section className="about-hero" id="about-top">
        <div className="container about-hero__layout">
          <div className="about-hero__col">
            <p className="kicker about-hero__eyebrow" data-aos="fade-up">
              <span className="kicker__index">01</span>
              <span className="kicker__line" />
              <span>Full Stack Web &amp; E-commerce Developer</span>
            </p>
            <h1 className="about-hero__title" data-aos="fade-up" data-aos-delay="60">
              Hi, I'm{" "}
              <em>Hamdan Zafar</em>
            </h1>
            <span className="about-hero__role" data-aos="fade-up" data-aos-delay="100">Shopify Plus Specialist · WordPress Developer · Development Lead</span>
            <p className="about-hero__desc" data-aos="fade-up" data-aos-delay="140">
              Web and e-commerce developer with 8+ years of professional experience, specializing in Shopify, Shopify Plus, WordPress, custom storefronts, integrations, performance optimization, and hands-on technical leadership.
            </p>
            <div className="about-hero__actions" data-aos="fade-up" data-aos-delay="180">
              <a href="#experience" className="btn btn--primary btn--lg ripple">
                {" "}
                <span>View Experience</span>
                {" "}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {" "}
              </a>
              {" "}
              <a href="#about-contact" className="btn btn--ghost btn--lg ripple">
                {" "}
                <span>Contact</span>
                {" "}
              </a>
            </div>
            <div className="about-hero__stats" data-aos="fade-up" data-aos-delay="220">
              <div className="about-hero__stat">
                <strong>8+</strong>
                <span>Years experience</span>
              </div>
              <div className="about-hero__stat">
                <strong>Shopify Plus</strong>
                <span>Primary specialization</span>
              </div>
              <div className="about-hero__stat">
                <strong>Lead + Build</strong>
                <span>Technical ownership</span>
              </div>
            </div>
          </div>
          <div className="hero-photo" data-aos="fade-up" data-aos-delay="140">
            <img src="/assets/Hamdan-profile.webp" alt="Hamdan Zafar" />
            {" "}
            <div className="hero-photo__badge">
              <i />
              <span>Open to opportunities</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="about-me">
        <div className="container">
          <div className="split-head">
            <div className="split-head__left" data-aos="fade-up">
              <p className="kicker">
                <span className="kicker__index">01</span>
                <span className="kicker__line" />
                <span>About</span>
              </p>
              <h2>Technical depth with practical e-commerce experience.</h2>
            </div>
            <div className="split-head__copy" data-aos="fade-up" data-aos-delay="80">
              <p>
                I am a Full Stack Web &amp; E-commerce Developer with a professional background spanning Shopify, Shopify Plus, WordPress, custom web development, CMS platforms, integrations, and e-commerce optimization.
              </p>
              <p>
                My career began in frontend and WordPress development and progressed into Shopify development and technical leadership. I have led development teams while remaining actively involved in implementation, debugging, optimization, client communication, and technical decision-making.
              </p>
              <p>
                That combination of hands-on development and technical ownership is why I founded{" "}
                <strong>Dev Logic Studio</strong>
                {" "}— a way to bring the same standard of work to more businesses under one roof, while I stay personally involved in every project we take on.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="experience">
        <div className="container">
          <div className="section-head" data-aos="fade-up">
            <p className="kicker kicker--center">
              <span className="kicker__index">02</span>
              <span className="kicker__line" />
              <span>Experience</span>
            </p>
            <h2 className="section-title">Professional Experience</h2>
          </div>
          <div className="exp-list">
            <article className="exp-job exp-job--featured" data-aos="fade-up" data-aos-delay="0">
              <div className="exp-job__meta">
                <span>2024 — Present</span>
                <span>Remote · Founder-led</span>
              </div>
              <h3>Dev Logic Studio</h3>
              <h4>Founder &amp; Lead Developer</h4>
              <p className="exp-job__note">My current, primary practice — I lead every client engagement personally</p>
              <ul>
                <li>
                  Founded the studio to bring hands-on Shopify, WordPress, and custom web development to more businesses under one roof.
                </li>
                <li>
                  Personally lead every client project from scope to launch — no hand-offs to a rotating team.
                </li>
                <li>Take on select ongoing contracts (including Kleeq, below) alongside studio client work.</li>
              </ul>
            </article>
            <article className="exp-job" data-aos="fade-up" data-aos-delay="80">
              <div className="exp-job__meta">
                <span>Nov 2022 — Present</span>
                <span>Remote · Contract · US-based</span>
              </div>
              <h3>Kleeq</h3>
              <h4>Full Stack Web &amp; E-commerce Developer, Development Lead</h4>
              <p className="exp-job__note">Primary / sole developer responsible for development</p>
              <ul>
                <li>
                  Manage the company's development work across e-commerce stores, themes, apps, integrations, and ongoing technical improvements.
                </li>
                <li>
                  Develop and customize Shopify and Shopify Plus storefronts and e-commerce functionality, including Checkout Champ integrations and conversion-focused features.
                </li>
                <li>Handle store optimization, A/B testing, and ongoing technical maintenance.</li>
              </ul>
            </article>
            <article className="exp-job" data-aos="fade-up" data-aos-delay="160">
              <div className="exp-job__meta">
                <span>Jan 2022 — Present</span>
                <span>Remote · Freelance</span>
              </div>
              <h3>Upwork</h3>
              <h4>Web &amp; E-commerce Developer | Shopify Plus | WordPress</h4>
              <ul>
                <li>
                  Deliver custom web and e-commerce development for clients across Shopify, Shopify Plus, and WordPress — see the transparency section below for verified reviews.
                </li>
                <li>
                  Provide ongoing development, debugging, optimization, and migrations for e-commerce projects.
                </li>
              </ul>
            </article>
            <article className="exp-job" data-aos="fade-up" data-aos-delay="240">
              <div className="exp-job__meta">
                <span>Jan 2022 — Oct 2023</span>
                <span>Remote · Full-time · US-based</span>
              </div>
              <h3>C2 Digital</h3>
              <h4>Full Stack Shopify Developer</h4>
              <ul>
                <li>
                  Developed and customized Shopify and Shopify Plus e-commerce stores using Liquid, HTML, CSS, JavaScript, AJAX, and JSON.
                </li>
                <li>
                  Collaborated with clients to translate business requirements into practical technical solutions.
                </li>
                <li>
                  Delivered responsive, cross-browser-tested storefronts across desktop, tablet, and mobile.
                </li>
              </ul>
            </article>
            <article className="exp-job" data-aos="fade-up" data-aos-delay="320">
              <div className="exp-job__meta">
                <span>Aug 2017 — Dec 2021</span>
                <span>Onsite · Lahore, Pakistan</span>
              </div>
              <h3>TechLeadz</h3>
              <h4>Team Lead / Senior Web Developer</h4>
              <p className="exp-job__note">Career progression: Frontend &amp; WordPress Developer → Shopify Developer → Team Lead</p>
              <ul>
                <li>
                  Progressed from Frontend/WordPress development into Shopify development, building fully custom e-commerce stores from scratch.
                </li>
                <li>
                  Became Team Lead in 2020, managing a team of 8–10 developers while staying hands-on with development, code reviews, and mentoring.
                </li>
                <li>
                  Coordinated project timelines and technical priorities, working directly with clients on tailored solutions.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>
      <section className="section" id="skills">
        <div className="container">
          <div className="section-head" data-aos="fade-up">
            <p className="kicker kicker--center">
              <span className="kicker__index">03</span>
              <span className="kicker__line" />
              <span>Expertise</span>
            </p>
            <h2 className="section-title">Core Expertise</h2>
          </div>
          <div className="expertise-grid" data-aos="fade-up" data-aos-delay="80">
            <div className="expertise-card">
              <span className="expertise-card__num">01</span>
              <h3>Shopify &amp; E-commerce</h3>
              <p>
                Shopify, Shopify Plus, Liquid, theme development, custom sections, cart experiences, checkout enhancements, migrations, optimization, and e-commerce customization.
              </p>
            </div>
            <div className="expertise-card">
              <span className="expertise-card__num">02</span>
              <h3>Web Development</h3>
              <p>
                HTML5, CSS3, JavaScript, PHP, responsive development, browser compatibility, debugging, performance optimization, and custom web solutions.
              </p>
            </div>
            <div className="expertise-card">
              <span className="expertise-card__num">03</span>
              <h3>CMS &amp; Platforms</h3>
              <p>
                WordPress, WooCommerce, Joomla, Drupal, Wix, Webflow, Strapi, and custom CMS-based development.
              </p>
            </div>
            <div className="expertise-card">
              <span className="expertise-card__num">04</span>
              <h3>Integrations</h3>
              <p>
                Third-party applications, APIs, e-commerce integrations, checkout solutions, tracking/pixels, and custom JavaScript integrations.
              </p>
            </div>
            <div className="expertise-card">
              <span className="expertise-card__num">05</span>
              <h3>Modern JavaScript</h3>
              <p>
                React, Nuxt.js, AJAX, JSON, API integration, interactive storefront functionality, and modern frontend practices.
              </p>
            </div>
            <div className="expertise-card">
              <span className="expertise-card__num">06</span>
              <h3>Technical Leadership</h3>
              <p>
                Team leadership, task planning, code reviews, mentoring, technical direction, client communication, delivery coordination, and problem solving.
              </p>
            </div>
          </div>
          <div className="tag-cloud" data-aos="fade-up" data-aos-delay="120">
            <span className="tag-pill">Shopify</span>
            {" "}
            <span className="tag-pill">Shopify Plus</span>
            {" "}
            <span className="tag-pill">Liquid</span>
            {" "}
            <span className="tag-pill">JavaScript</span>
            {" "}
            <span className="tag-pill">PHP</span>
            {" "}
            <span className="tag-pill">HTML5</span>
            {" "}
            <span className="tag-pill">CSS3</span>
            {" "}
            <span className="tag-pill">React</span>
            {" "}
            <span className="tag-pill">Nuxt.js</span>
            {" "}
            <span className="tag-pill">WordPress</span>
            {" "}
            <span className="tag-pill">WooCommerce</span>
            {" "}
            <span className="tag-pill">Strapi</span>
            {" "}
            <span className="tag-pill">AJAX</span>
            {" "}
            <span className="tag-pill">JSON</span>
            {" "}
            <span className="tag-pill">API Integration</span>
            {" "}
            <span className="tag-pill">Tailwind CSS</span>
            {" "}
            <span className="tag-pill">Bootstrap</span>
            {" "}
            <span className="tag-pill">MERN Stack</span>
            {" "}
            <span className="tag-pill">Python</span>
          </div>
        </div>
      </section>
      <section className="section" id="education">
        <div className="container">
          <div className="split-head">
            <div className="split-head__left" data-aos="fade-up">
              <p className="kicker">
                <span className="kicker__index">04</span>
                <span className="kicker__line" />
                <span>Education</span>
              </p>
              <h2>Education</h2>
            </div>
            <article className="edu-card" data-aos="fade-up" data-aos-delay="80">
              <span className="edu-card__date">2017 — 2021</span>
              <h3>Bachelor of Science in Computer Science</h3>
              <h4>Virtual University of Pakistan</h4>
              <p>
                Built a strong foundation in computer science, including algorithms, data structures, software engineering, databases, networking, and problem-solving. Balanced academic studies with professional development work, strengthening practical application, time management, and multitasking skills.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="statement-band">
        <div className="container">
          <p className="kicker" data-aos="fade-up">
            <span className="kicker__index">05</span>
            <span className="kicker__line" />
            <span>Value</span>
          </p>
          <h2 data-aos="fade-up" data-aos-delay="60">From storefront development to technical ownership.</h2>
          <p className="statement-sub" data-aos="fade-up" data-aos-delay="120">
            I bring hands-on engineering experience together with e-commerce expertise, leadership, problem solving, and responsibility for production web environments.
          </p>
        </div>
      </section>
      <section className="upwork-section" id="upwork">
        <div className="container upwork-grid">
          <div className="upwork-grid__text" data-aos="fade-up">
            <p className="kicker">
              <span className="kicker__index">06</span>
              <span className="kicker__line" />
              <span>Verified Track Record</span>
            </p>
            <h2 className="section-title">Full transparency, backed by Upwork</h2>
            <p className="section-sub section-sub--left">
              The Upwork work listed above isn't just a line on this page — it's independently verified. Every review, rating, and completed job on my profile is public, so you can check it yourself before we talk.
            </p>
            <ul className="upwork-list">
              <li>
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {" "}
                <span>
                  <strong>Verified client reviews</strong>
                  {" "}— every review is tied to a completed, paid job.
                </span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {" "}
                <span>
                  <strong>Job Success Score</strong>
                  {" "}— a public, Upwork-calculated measure of client satisfaction.
                </span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {" "}
                <span>
                  <strong>Secure milestone payments</strong>
                  {" "}— funds are held and released through Upwork, not off-platform.
                </span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {" "}
                <span>
                  <strong>Full work history</strong>
                  {" "}— every project on the record, visible to anyone.
                </span>
              </li>
            </ul>
            <a href="https://www.upwork.com/freelancers/hamdanzafar" target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg ripple">
              {" "}
              <span>View My Verified Upwork Profile</span>
              {" "}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {" "}
            </a>
          </div>
          <aside className="hero__panel upwork-panel" data-aos="fade-up" data-aos-delay="120">
            <div className="hero__panel-head">
              <span className="hero__panel-dot" />
              {" "}
              <span className="hero__panel-dot" />
              {" "}
              <span className="hero__panel-dot" />
              {" "}
              <span className="hero__panel-title">upwork.com/freelancers/hamdanzafar</span>
            </div>
            <div className="hero__panel-body">
              <div className="hero__panel-row">
                <span className="hero__panel-key">role</span>
                {" "}
                <span className="hero__panel-val">Web &amp; E-commerce Developer</span>
              </div>
              <div className="hero__panel-row">
                <span className="hero__panel-key">specialization</span>
                {" "}
                <span className="hero__panel-val">Shopify Plus · WordPress</span>
              </div>
              <div className="hero__panel-row">
                <span className="hero__panel-key">active since</span>
                {" "}
                <span className="hero__panel-val">Jan 2022</span>
              </div>
              <div className="hero__panel-row">
                <span className="hero__panel-key">status</span>
                {" "}
                <span className="hero__panel-val hero__panel-val--ok">Available</span>
                {" "}
              </div>
              <div className="hero__panel-divider" />
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-dim)", lineHeight: "1.6" }}>
                Job Success Score, total jobs, and hours worked are visible directly on the live profile — click through to see current numbers.
              </p>
            </div>
            <div className="upwork-panel-footer">
              <a href="https://www.upwork.com/freelancers/hamdanzafar" target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--block ripple">
                <span>Open Upwork Profile</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
      <section className="section" id="about-contact">
        <div className="container">
          <div className="about-cta" data-aos="fade-up">
            <div className="about-cta__inner">
              <p className="kicker kicker--center">
                <span className="kicker__index">07</span>
                <span className="kicker__line" />
                <span>Contact</span>
              </p>
              <h2>Ready to start your next project?</h2>
              <p>
                Open to professional opportunities, e-commerce development projects, and technical collaborations — through Dev Logic Studio or directly.
              </p>
              <a href="/#contact" className="btn btn--primary btn--lg ripple">
                {" "}
                <span>Start a Project</span>
                {" "}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {" "}
              </a>
              <div className="about-cta__links">
                <a href="/#portfolio">
                  {" "}
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 4h16v16H4V4z" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M4 9h16M9 9v11" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  {" "}Portfolio{" "}
                </a>
                {" "}
                <a href="https://www.upwork.com/freelancers/hamdanzafar" target="_blank" rel="noopener noreferrer">
                  {" "}
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M8 9v3.2a2.8 2.8 0 005.6 0V9M13.6 12a2.4 2.4 0 112.4 2.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  {" "}Upwork{" "}
                </a>
                {" "}
                <a href="mailto:hello@devlogicstudio.com">
                  {" "}
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 4h16v16H4V4z" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M4 5l8 7 8-7" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  {" "}Email{" "}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
