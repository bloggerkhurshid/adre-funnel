import React from 'react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-brand">
          <img src="/logo.png" alt="ProjuktiSoft Logo" />
          <strong className="footer-brand-name">
            ProjuktiSoft
          </strong>
        </div>

        <p className="footer-brand-desc">
          ProjuktiSoft is a technology consulting and software engineering firm. We engineer scalable web platforms, high-performance digital architectures, and custom automation solutions.
        </p>

        {/* Corporate Legal & Support Links */}
        <div className="policy-links-row">
          <a href="/contact" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>
            Contact Us
          </a>
          <span>•</span>
          <a href="/terms" onClick={(e) => { e.preventDefault(); onNavigate('terms'); }}>
            Terms &amp; Conditions
          </a>
          <span>•</span>
          <a href="/refund-policy" onClick={(e) => { e.preventDefault(); onNavigate('refund'); }}>
            Refunds &amp; Cancellations
          </a>
          <span>•</span>
          <a href="/privacy-policy" onClick={(e) => { e.preventDefault(); onNavigate('privacy'); }}>
            Privacy Policy
          </a>
          <span>•</span>
          <a href="/admin" onClick={(e) => { e.preventDefault(); onNavigate('admin'); }} className="footer-admin-link">
            Admin
          </a>
        </div>

        <p className="footer-disclaimer-text">
          Disclaimer: All technical services, web platforms, and digital solutions are engineered according to industry best practices and client specifications.
        </p>

        <p className="footer-copyright-text">
          © 2026 ProjuktiSoft. All rights reserved. Registered in Assam, India.
        </p>
      </div>
    </footer>
  );
}
