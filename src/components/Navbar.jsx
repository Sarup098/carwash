import { useState, useEffect } from 'react'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <a href="#" className="nav-logo">
        <div className="nav-logo-icon">🚿</div>
        <span className="nav-logo-text">Shree Raj Carwash</span>
      </a>

      <ul className={`nav-links ${mobileOpen ? 'open' : ''}`}>
        <li><a href="#status">Status</a></li>
        <li><a href="#live">Live View</a></li>
        <li><a href="#membership">Membership</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#hours">Hours</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#membership" className="nav-cta">Join Now</a></li>
      </ul>

      <button
        className="mobile-menu-btn"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  )
}

export default Navbar
