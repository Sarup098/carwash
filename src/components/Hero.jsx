function Hero({ isOpen }) {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />

      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          {isOpen ? 'We\'re Open Now' : 'Currently Closed'}
        </div>

        <h1>
          Premium Car Care at{' '}
          <span className="highlight">Shree Raj Carwash</span>
        </h1>

        <p className="hero-subtitle">
          Experience the finest car wash service with real-time tracking,
          live monitoring, and exclusive membership benefits.
        </p>

        <div className="hero-actions">
          <a href="#membership" className="btn btn-primary">
            Get Membership — ₹1,000
          </a>
          <a href="#live" className="btn btn-outline">
            Watch Live →
          </a>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-value">5,000+</div>
            <div className="hero-stat-label">Cars Washed</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">4.9★</div>
            <div className="hero-stat-label">Rating</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value">3+</div>
            <div className="hero-stat-label">Years Trusted</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
