function Membership() {
  return (
    <section className="section membership-section" id="membership">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">Exclusive Plan</span>
          <h2 className="section-title">Membership That Saves You More</h2>
          <p className="section-desc">
            One plan, unlimited value. Join the Shree Raj Carwash family and
            keep your car spotless all year round.
          </p>
        </div>

        <div className="membership-card">
          <div className="membership-popular">Best Value</div>

          <div className="membership-icon">👑</div>
          <h3 className="membership-name">Premium Monthly Plan</h3>

          <div className="membership-price">
            <span className="membership-currency">₹</span>
            <span className="membership-amount">1,000</span>
            <span className="membership-period">/month</span>
          </div>

          <p className="membership-tagline">
            Unbeatable care for your car at an unbeatable price.
          </p>

          <ul className="membership-features">
            <li className="membership-feature">
              <span className="membership-feature-icon">✓</span>
              3 premium full-service washes every month
            </li>
            <li className="membership-feature">
              <span className="membership-feature-icon">✓</span>
              Unlimited water washes — come anytime!
            </li>
            <li className="membership-feature">
              <span className="membership-feature-icon">✓</span>
              Priority bay access — skip the queue
            </li>
            <li className="membership-feature">
              <span className="membership-feature-icon">✓</span>
              Free interior vacuuming with each wash
            </li>
            <li className="membership-feature">
              <span className="membership-feature-icon">✓</span>
              Live camera access to watch your car
            </li>
            <li className="membership-feature">
              <span className="membership-feature-icon">✓</span>
              10% off on all add-on services
            </li>
          </ul>

          <button className="membership-cta">
            Join Now — ₹1,000/month
          </button>

          <p className="membership-note">
            No contracts. Cancel anytime. Membership starts immediately.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Membership
