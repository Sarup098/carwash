function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <a href="#" className="nav-logo">
            <div className="nav-logo-icon">🚿</div>
            <span className="nav-logo-text">Shree Raj Carwash</span>
          </a>
          <p>
            Your trusted car care partner. Premium washes, live monitoring,
            and unbeatable membership plans to keep your vehicle spotless.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#status">Live Status</a></li>
            <li><a href="#live">Live View</a></li>
            <li><a href="#membership">Membership</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Services</h4>
          <ul>
            <li><a href="#services">Premium Wash</a></li>
            <li><a href="#services">Water Wash</a></li>
            <li><a href="#services">Foam Wash</a></li>
            <li><a href="#services">Interior Detailing</a></li>
            <li><a href="#services">Ceramic Coating</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} Shree Raj Carwash. All rights reserved.</p>
        <div className="footer-socials">
          <a href="#" className="footer-social" aria-label="Instagram">📷</a>
          <a href="#" className="footer-social" aria-label="WhatsApp">💬</a>
          <a href="#" className="footer-social" aria-label="Facebook">📘</a>
          <a href="#" className="footer-social" aria-label="Google Maps">📍</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
