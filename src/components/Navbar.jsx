import React, { useState } from 'react';

export default function Navbar({ onNavigate }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (route, anchor = '') => {
    setIsMobileMenuOpen(false);
    if (anchor && window.location.pathname === '/' || window.location.pathname === '') {
      const el = document.getElementById(anchor.replace('#', ''));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (onNavigate) {
      onNavigate(route);
      if (anchor) {
        setTimeout(() => {
          const el = document.getElementById(anchor.replace('#', ''));
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        {/* Brand Link */}
        <a 
          href="/" 
          onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} 
          className="brand-link"
        >
          <img src="/logo.png" alt="ProjuktiSoft Logo" className="brand-logo-img" />
          <div className="brand-title">
            <span>ProjuktiSoft</span>
          </div>
        </a>

        {/* Desktop Navigation Menu - Corporate Tech Agency */}
        <ul className="nav-menu">
          <li>
            <a href="/" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
              Home
            </a>
          </li>
          <li>
            <a href="/#services" onClick={(e) => { e.preventDefault(); handleNavClick('home', 'services'); }}>
              What We Do
            </a>
          </li>
          <li>
            <a href="/#about" onClick={(e) => { e.preventDefault(); handleNavClick('home', 'about'); }}>
              About Us
            </a>
          </li>
          <li>
            <a href="/contact" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}>
              Contact
            </a>
          </li>
          <li>
            <a 
              href="/#query-section" 
              onClick={(e) => { e.preventDefault(); handleNavClick('home', 'query-section'); }}
              style={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: '#ffffff',
                padding: '7px 18px',
                borderRadius: '999px',
                fontWeight: 700,
                fontSize: '0.84rem'
              }}
            >
              Get in Touch
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger Toggle */}
        <div className="nav-mobile-actions">
          <button
            type="button"
            className="nav-hamburger-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="4" y1="7" x2="20" y2="7"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="17" x2="20" y2="17"></line>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu - Corporate Tech Agency */}
      {isMobileMenuOpen && (
        <div className="nav-mobile-drawer">
          <ul className="nav-mobile-list">
            <li>
              <a href="/" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
                <span>🏠 Home</span>
                <span className="mobile-chevron">→</span>
              </a>
            </li>
            <li>
              <a href="/#services" onClick={(e) => { e.preventDefault(); handleNavClick('home', 'services'); }}>
                <span>💻 What We Do (Services)</span>
                <span className="mobile-chevron">→</span>
              </a>
            </li>
            <li>
              <a href="/#about" onClick={(e) => { e.preventDefault(); handleNavClick('home', 'about'); }}>
                <span>🏢 About ProjuktiSoft</span>
                <span className="mobile-chevron">→</span>
              </a>
            </li>
            <li>
              <a href="/contact" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}>
                <span>💬 Contact Customer Support</span>
                <span className="mobile-chevron">→</span>
              </a>
            </li>
            <li className="mobile-highlight-item">
              <a href="/#query-section" onClick={(e) => { e.preventDefault(); handleNavClick('home', 'query-section'); }}>
                <span>✉️ Discuss Your Project / Inquiry</span>
                <span className="mobile-badge-new">SUBMIT</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
