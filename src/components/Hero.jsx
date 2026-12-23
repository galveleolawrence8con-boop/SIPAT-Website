function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-overlay" />
      <div className="container hero-content">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> AI-POWERED MARKET INTELLIGENCE</p>

          <h1>See What<br />Matters.</h1>

          <p className="hero-description">
            Transform complex financial data into clear, actionable insights through explainable analytics and artificial intelligence.
          </p>

          <div className="hero-actions">
            <a href="#product" className="button button-lime">
              Explore SIPAT <span>→</span>
            </a>
            <a href="#how-it-works" className="hero-secondary-link">
              <span className="play-button">▶</span>
              See how it works
            </a>
          </div>
        </div>

        <div className="hero-photo-placeholder">
          <div className="photo-placeholder-overlay">
            <span className="photo-placeholder-label">HERO IMAGE PLACEHOLDER</span>
            <strong>See the market<br />from a clearer view.</strong>
            <small>Replace with approved SIPAT hero photography</small>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
