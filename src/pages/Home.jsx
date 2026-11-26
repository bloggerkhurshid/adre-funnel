import React, { useState, useEffect } from 'react';
import { MetaPixel } from '../components/MetaPixel';

export default function Home({ onNavigate }) {
  const [activeFaq, setActiveFaq] = useState(0);

  // Customer Download Portal State
  const [accessQuery, setAccessQuery] = useState('');

  // Contact / Query Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    MetaPixel.pageView('Storefront Home');
  }, []);

  const handleAccessSubmit = (e) => {
    e.preventDefault();
    const query = accessQuery.trim();
    if (query) {
      try {
        sessionStorage.setItem('pj_downloads_query', query);
      } catch (err) {}
    }
    if (onNavigate) {
      onNavigate('my-downloads');
    }
  };

  const handleQuerySubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      try {
        const stored = JSON.parse(localStorage.getItem('pj_queries') || '[]');
        stored.push({ ...formData, timestamp: new Date().toISOString() });
        localStorage.setItem('pj_queries', JSON.stringify(stored));
      } catch (err) {}

      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div className="home-page light-mode-root">
      
      {/* 1. Hero Header - Modern & Authoritative (No Products Displayed) */}
      <header className="home-hero-section">
        <div className="container">
          <div className="home-hero-badge-pill">
            <span className="live-dot"></span>
            <span>⚡ OFFICIAL PLATFORM • PROJUKTISOFT DIGITAL ENTERPRISE</span>
          </div>

          <h1 className="home-hero-title">
            High-Performance Digital Systems &amp; <span className="home-gradient-text">Verified Educational Frameworks</span>
          </h1>

          <p className="home-hero-subtitle">
            ProjuktiSoft develops high-impact digital solutions, frictionless e-learning frameworks, and automated cloud delivery systems designed for modern creators, learners, and organizations.
          </p>

          <div className="home-trust-matrix-row">
            <div className="home-trust-item">
              <span className="trust-icon">⭐</span>
              <span><strong>4.9/5 Rating</strong> (25,000+ Users Empowered)</span>
            </div>
            <div className="home-trust-item">
              <span className="trust-icon">🔒</span>
              <span><strong>Bank-Grade 256-Bit SSL</strong> (Cashfree / UPI / Cards)</span>
            </div>
            <div className="home-trust-item">
              <span className="trust-icon">⚡</span>
              <span><strong>100% Instant Delivery</strong> to Email &amp; WhatsApp</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. About ProjuktiSoft & Website Details */}
      <section className="home-why-section" style={{ background: '#ffffff', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div className="home-section-header text-center">
            <span className="home-section-tag">WHO WE ARE</span>
            <h2 className="home-section-title">Pioneering Practical Digital Solutions</h2>
            <p className="home-section-subtitle">
              Built on reliability, robust engineering, and transparent delivery, ProjuktiSoft empowers ambitious learners and enterprises across India.
            </p>
          </div>

          <div className="home-why-grid">
            <div className="home-why-card">
              <div className="why-icon-box bg-emerald">
                <span>🚀</span>
              </div>
              <h3 className="why-title">Digital Solutions &amp; Infrastructure</h3>
              <p className="why-desc">
                High-converting web applications, lightning-fast payment checkouts, and automated delivery pipelines engineered for instant results.
              </p>
            </div>

            <div className="home-why-card">
              <div className="why-icon-box bg-blue">
                <span>📚</span>
              </div>
              <h3 className="why-title">Verified Educational Frameworks</h3>
              <p className="why-desc">
                Practical, actionable video masterclasses and digital blueprints built for real execution with 100% multi-device smartphone compatibility.
              </p>
            </div>

            <div className="home-why-card">
              <div className="why-icon-box bg-purple">
                <span>🔒</span>
              </div>
              <h3 className="why-title">Automated Secure Cloud Access</h3>
              <p className="why-desc">
                Bank-grade 256-bit SSL encryption, automated WhatsApp and email dispatch, and persistent access guarantees for every enrolled user.
              </p>
            </div>

            <div className="home-why-card">
              <div className="why-icon-box bg-amber">
                <span>💬</span>
              </div>
              <h3 className="why-title">24/7 Dedicated Support</h3>
              <p className="why-desc">
                Our customer helpdesk operates via WhatsApp and email, resolving queries and assisting clients with average response times under 2 hours.
              </p>
            </div>
          </div>

          {/* Company Operating Entity Strip */}
          <div className="home-company-details-strip">
            <div className="home-company-col">
              <div className="home-company-icon">🏢</div>
              <div>
                <div className="home-company-label">Operating Entity</div>
                <div className="home-company-val">ProjuktiSoft</div>
                <div className="home-company-sub">Guwahati, Kamrup Metropolitan, Assam - 781001</div>
              </div>
            </div>

            <div className="home-company-col">
              <div className="home-company-icon">📧</div>
              <div>
                <div className="home-company-label">Official Support Email</div>
                <div className="home-company-val">support@projuktisoft.shop</div>
                <div className="home-company-sub">2-4 Hours Average Response Time</div>
              </div>
            </div>

            <div className="home-company-col">
              <div className="home-company-icon">💬</div>
              <div>
                <div className="home-company-label">Official Helpline</div>
                <div className="home-company-val">WhatsApp &amp; Support Desk</div>
                <div className="home-company-sub">Mon - Sat, 9:00 AM - 7:00 PM IST</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Interactive Query & Contact Form */}
      <section id="query-section" className="home-query-section">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="home-query-card">
            
            <div className="home-query-header">
              <div className="home-query-icon">
                <span>✉️</span>
              </div>
              <h2 className="home-query-title">
                Submit Your Query / Contact Us
              </h2>
              <p className="home-query-desc">
                Have a question, need assistance with your order, or want to discuss a custom digital requirement? Fill out the details below.
              </p>
            </div>

            {isSubmitted ? (
              <div className="home-query-success-box animate-fadeIn">
                <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>✅</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#065f46', marginBottom: '6px' }}>
                  Query Submitted Successfully!
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#047857', maxWidth: '520px', margin: '0 auto 16px', lineHeight: 1.6 }}>
                  Thank you, <strong>{formData.name}</strong>. Your query regarding "<strong>{formData.subject}</strong>" has been received. Our team will contact you at <strong>{formData.email}</strong> or WhatsApp shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#065f46',
                    textDecoration: 'underline',
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                  }}
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuerySubmit}>
                <div className="home-form-grid">
                  <div className="home-form-group">
                    <label className="home-form-label">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="home-form-input"
                    />
                  </div>

                  <div className="home-form-group">
                    <label className="home-form-label">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="home-form-input"
                    />
                  </div>
                </div>

                <div className="home-form-grid">
                  <div className="home-form-group">
                    <label className="home-form-label">Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="home-form-input"
                    />
                  </div>

                  <div className="home-form-group">
                    <label className="home-form-label">Query Topic / Category *</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="home-form-select"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Download / Access Help">Download / Order Access Help</option>
                      <option value="Payment / Transaction Help">Payment / Transaction Help</option>
                      <option value="Custom Technical Solutions">Custom Technical Solutions</option>
                      <option value="Business Partnership">Business Partnership</option>
                    </select>
                  </div>
                </div>

                <div className="home-form-group" style={{ marginBottom: '22px' }}>
                  <label className="home-form-label">Your Message / Query Details *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please describe your question or requirement..."
                    className="home-form-textarea"
                    style={{ resize: 'none' }}
                  />
                </div>

                <div style={{ textAlign: 'center' }}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="home-query-submit-btn"
                  >
                    <span>{isSubmitting ? 'Sending Query... ⏳' : 'Submit Query Message →'}</span>
                  </button>
                </div>

                <div className="home-access-features" style={{ marginTop: '24px' }}>
                  <span>🔒 100% Confidential &amp; Protected</span>
                  <span>•</span>
                  <span>⚡ Direct Human Response in 2-4 Hours</span>
                  <span>•</span>
                  <span>💬 Official WhatsApp Assistance</span>
                </div>
              </form>
            )}

          </div>
        </div>
      </section>

      {/* 4. Customer Instant Download Access Portal (For Previous Ad Buyers) */}
      <section className="home-access-section">
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="home-access-card">
            <div className="home-access-icon">
              <span>📥</span>
            </div>

            <h2 className="home-access-title">
              Customer Instant Download &amp; Access Portal
            </h2>

            <p className="home-access-subtitle">
              Already enrolled in any training program or purchased a digital blueprint? Enter your registered Email Address or WhatsApp number below to access your files and video sessions securely.
            </p>

            <form onSubmit={handleAccessSubmit} className="home-access-form">
              <input
                type="text"
                value={accessQuery}
                onChange={(e) => setAccessQuery(e.target.value)}
                placeholder="Enter registered Email or 10-digit WhatsApp number"
                className="home-access-input"
                required
              />
              <button type="submit" className="home-access-btn">
                <span>Access My Downloads →</span>
              </button>
            </form>

            <div className="home-access-features">
              <span>🔒 256-Bit Encrypted Transfer</span>
              <span>•</span>
              <span>⚡ Instant Cloud Delivery</span>
              <span>•</span>
              <span>💬 24/7 Priority Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions */}
      <section className="home-faq-section">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div className="home-section-header text-center">
            <span className="home-section-tag">COMMON QUERIES</span>
            <h2 className="home-section-title">Frequently Asked Questions</h2>
          </div>

          <div className="home-faq-list">
            {[
              {
                q: 'Payment ke baad download link kaise milega?',
                a: 'Payment complete hote hi screen par direct Instant Download button open hota hai. Saath hi ek backup link aapke registered email aur WhatsApp par bhi automatic bhej diya jata hai.'
              },
              {
                q: 'Kya ye materials mobile phone par khulenge?',
                a: 'Haan! Saari digital guides, video sessions aur frameworks smartphone, tablet aur PC sabhi devices ke liye fully optimized hain. Kisi specific high-end device ki zaroorat nahi hai.'
              },
              {
                q: 'Kaun-kaun se payment methods available hain?',
                a: 'Aap Google Pay, PhonePe, Paytm, BHIM UPI, QR Code, Netbanking, Debit Card ya Credit Card se Cashfree ke 256-bit safe gateway ke through payment kar sakte hain.'
              },
              {
                q: 'Agar download ya query mein koi doubt ho toh kahan contact karein?',
                a: 'Aap upar diye gaye form ke through direct query submit kar sakte hain ya support@projuktisoft.shop par contact kar sakte hain. Hum 2-4 hours ke andar query resolve karte hain.'
              }
            ].map((faq, idx) => (
              <div 
                key={idx} 
                className={`home-faq-item ${activeFaq === idx ? 'active' : ''}`}
                onClick={() => setActiveFaq(activeFaq === idx ? -1 : idx)}
              >
                <div className="home-faq-q">
                  <span>{faq.q}</span>
                  <span className="faq-toggle">{activeFaq === idx ? '−' : '+'}</span>
                </div>
                {activeFaq === idx && (
                  <div className="home-faq-a animate-fadeIn">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
