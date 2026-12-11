// Homepage — stats-band section (markup carried over from the original index.html)
export default function StatsBand() {
  return (
    <section className="stats-band">
      <div className="container">
        <div className="stats-band__grid">
          <div className="stats-band__item" data-aos="fade-up" data-aos-delay="0">
            <span className="stats-band__num" data-count="100" data-suffix="+">0</span>
            {" "}
            <span className="stats-band__label">Projects</span>
          </div>
          <div className="stats-band__item" data-aos="fade-up" data-aos-delay="80">
            <span className="stats-band__num" data-count="25" data-suffix="+">0</span>
            {" "}
            <span className="stats-band__label">Clients</span>
          </div>
          <div className="stats-band__item" data-aos="fade-up" data-aos-delay="160">
            <span className="stats-band__num" data-count="100" data-suffix="%">0</span>
            {" "}
            <span className="stats-band__label">Client Satisfaction</span>
          </div>
          <div className="stats-band__item" data-aos="fade-up" data-aos-delay="240">
            <span className="stats-band__num" data-static="24/7">0</span>
            {" "}
            <span className="stats-band__label">Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
