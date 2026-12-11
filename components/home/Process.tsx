// Homepage — process section (markup carried over from the original index.html)
export default function Process() {
  return (
    <section className="process" id="process">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <p className="kicker kicker--center">
            <span className="kicker__index">05</span>
            <span className="kicker__line" />
            <span>How We Work</span>
          </p>
          <h2 className="section-title">A process built for clarity</h2>
          <p className="section-sub">Six structured steps take every project from idea to long-term growth.</p>
        </div>
        <div className="timeline">
          <div className="timeline__line" aria-hidden="true">
            <span className="timeline__line-fill" id="timelineFill" />
          </div>
          <div className="timeline__item" data-aos="fade-up" data-aos-delay="0">
            <div className="timeline__node">01</div>
            <h3>Discovery &amp; Planning</h3>
            <p>We learn your business, audience, and goals to define the right scope.</p>
          </div>
          <div className="timeline__item" data-aos="fade-up" data-aos-delay="80">
            <div className="timeline__node">02</div>
            <h3>Design &amp; Wireframing</h3>
            <p>Wireframes and visual concepts map the experience before code begins.</p>
          </div>
          <div className="timeline__item" data-aos="fade-up" data-aos-delay="160">
            <div className="timeline__node">03</div>
            <h3>Development</h3>
            <p>Clean, scalable code brings the approved design to life.</p>
          </div>
          <div className="timeline__item" data-aos="fade-up" data-aos-delay="240">
            <div className="timeline__node">04</div>
            <h3>Testing &amp; Optimization</h3>
            <p>Cross-browser, performance, and security testing before anything ships.</p>
          </div>
          <div className="timeline__item" data-aos="fade-up" data-aos-delay="320">
            <div className="timeline__node">05</div>
            <h3>Launch</h3>
            <p>A controlled go-live with monitoring in place from minute one.</p>
          </div>
          <div className="timeline__item" data-aos="fade-up" data-aos-delay="400">
            <div className="timeline__node">06</div>
            <h3>Support &amp; Growth</h3>
            <p>Ongoing maintenance and iteration to keep growing after launch.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
