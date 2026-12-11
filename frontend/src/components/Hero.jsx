function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1 id="hero-title">Marketing that brings people and brands together</h1>
          <p>
            Converge, collaborate and change. This is the internal hub for the Osumare team:
            campaigns, tools and the way we work, all in one place.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#services">
              See our services
            </a>
            <a className="btn btn--ghost" href="#contact">
              Contact the web team
            </a>
          </div>
        </div>

        {/* Decorative rings drawn with SVG, so there is no image to download */}
        <svg className="hero__art" viewBox="0 0 360 360" aria-hidden="true" focusable="false">
          <circle cx="180" cy="180" r="150" fill="none" stroke="#8fc16a" strokeWidth="14" strokeDasharray="520 420" strokeLinecap="round" />
          <circle cx="180" cy="180" r="112" fill="none" stroke="#e7a49a" strokeWidth="14" strokeDasharray="380 330" strokeLinecap="round" />
          <circle cx="180" cy="180" r="70" fill="none" stroke="#0b5ea8" strokeWidth="18" />
        </svg>
      </div>
    </section>
  );
}

export default Hero;
