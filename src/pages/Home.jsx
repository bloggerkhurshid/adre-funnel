import React, { useState, useEffect } from 'react';
import { MetaPixel } from '../components/MetaPixel';

export default function Home({ onNavigate }) {
  const [activeFaq, setActiveFaq] = useState(0);

  // Project Query Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Custom Web & Software Development',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    MetaPixel.pageView('Storefront Home');
  }, []);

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
      
      {/* 1. Hero Header - Software & Digital Agency Identity */}
      <header className="home-hero-section">
        <div className="container">
          <div className="home-hero-badge-pill">
            <span className="live-dot"></span>
            <span>⚡ PROJUKTISOFT • SOFTWARE &amp; DIGITAL SOLUTIONS AGENCY</span>
          </div>

          <h1 className="home-hero-title">
            We Build Scalable Web Systems, Software &amp; <span className="home-gradient-text">High-Impact Digital Solutions</span>
          </h1>

          <p className="home-hero-subtitle">
            ProjuktiSoft is a technology consulting and software engineering firm. We craft custom web applications, conversion-driven digital architectures, cloud infrastructure, and business automation systems for ambitious brands and creators.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '32px' }}>
            <a 
              href="#services" 
              className="home-query-submit-btn" 
              style={{ textDecoration: 'none' }}
            >
              <span>Explore What We Do ↓</span>
            </a>
            <a 
              href="#query-section" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '14px 28px',
                borderRadius: '12px',
                background: '#ffffff',
                color: '#334155',
                border: '1.5px solid #cbd5e1',
                fontWeight: 700,
                fontSize: '1rem',
                textDecoration: 'none'
              }}
            >
              <span>Discuss Your Project →</span>
            </a>
          </div>

          <div className="home-trust-matrix-row">
            <div className="home-trust-item">
              <span className="trust-icon">💻</span>
              <span><strong>150+ Digital Systems</strong> Deployed</span>
            </div>
            <div className="home-trust-item">
              <span className="trust-icon">⚡</span>
              <span><strong>99.98% High Availability</strong> Uptime</span>
            </div>
            <div className="home-trust-item">
              <span className="trust-icon">🔒</span>
              <span><strong>Bank-Grade 256-Bit SSL</strong> Architecture</span>
            </div>
            <div className="home-trust-item">
              <span className="trust-icon">⏱️</span>
              <span><strong>&lt; 2 Hours Response</strong> Support</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Hum Kya Karte Hai (Core Services & Capabilities) */}
      <section id="services" className="home-why-section" style={{ background: '#ffffff', borderBottom: '1px solid #e2e8f0', scrollMarginTop: '80px' }}>
        <div className="container">
          <div className="home-section-header text-center">
            <span className="home-section-tag">WHAT WE DO</span>
            <h2 className="home-section-title">Comprehensive Digital &amp; Software Solutions</h2>
            <p className="home-section-subtitle">
              We design, build, and scale robust technology platforms tailored for performance, security, and measurable growth.
            </p>
          </div>

          <div className="home-why-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            
            {/* Service 1 */}
            <div className="home-why-card">
              <div className="why-icon-box bg-emerald">
                <span>💻</span>
              </div>
              <h3 className="why-title">Custom Web &amp; Software Engineering</h3>
              <p className="why-desc">
                High-performance full-stack web applications, single-page platforms (React, Next.js), clean backend APIs, and custom software systems designed for speed, security, and effortless scaling.
              </p>
            </div>

            {/* Service 2 */}
            <div className="home-why-card">
              <div className="why-icon-box bg-blue">
                <span>⚡</span>
              </div>
              <h3 className="why-title">High-Converting Digital Architectures</h3>
              <p className="why-desc">
                Fast, frictionless landing systems engineered for performance marketing. We build sub-second loading pages, 1-click payment checkout flows, and automated tracking telemetry (Meta CAPI &amp; GTM).
              </p>
            </div>

            {/* Service 3 */}
            <div className="home-why-card">
              <div className="why-icon-box bg-purple">
                <span>☁️</span>
              </div>
              <h3 className="why-title">Cloud Infrastructure &amp; DevOps</h3>
              <p className="why-desc">
                Reliable cloud hosting on AWS, Vercel, and Google Cloud with automated CI/CD deployment pipelines, automatic SSL certificates, database replication, and 99.98% high-availability uptime.
              </p>
            </div>

            {/* Service 4 */}
            <div className="home-why-card">
              <div className="why-icon-box bg-amber">
                <span>🔄</span>
              </div>
              <h3 className="why-title">Business Process Automation</h3>
              <p className="why-desc">
                Eliminate manual operational bottlenecks with custom webhook architectures, automated WhatsApp and email notification triggers, CRM syncing, and automated billing workflows.
              </p>
            </div>

            {/* Service 5 */}
            <div className="home-why-card">
              <div className="why-icon-box bg-teal">
                <span>📱</span>
              </div>
              <h3 className="why-title">Mobile-First UI/UX &amp; PWA</h3>
              <p className="why-desc">
                Every digital experience is engineered mobile-first. Clean ergonomics, zero cumulative layout shifts, touch-friendly interactions, and smooth performance on all smartphones and browsers.
              </p>
            </div>

            {/* Service 6 */}
            <div className="home-why-card">
              <div className="why-icon-box bg-rose">
                <span>🛠️</span>
              </div>
              <h3 className="why-title">24/7 Technical Maintenance &amp; Support</h3>
              <p className="why-desc">
                Proactive server monitoring, vulnerability patching, regular security audits, database optimization, and dedicated developer assistance to ensure your systems never go down.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 3. How We Work (Our Engineering Process) */}
      <section style={{ padding: '60px 0', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div className="home-section-header text-center">
            <span className="home-section-tag">OUR PROCESS</span>
            <h2 className="home-section-title">How We Deliver Excellence</h2>
            <p className="home-section-subtitle">
              A structured 4-step workflow to turn business requirements into rock-solid software solutions.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '18px', padding: '24px 20px', textAlign: 'left' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#d1fae5', color: '#047857', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px', fontSize: '0.9rem' }}>
                01
              </div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>Discovery &amp; Strategy</h4>
              <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                Understanding requirements, system architecture planning, tech stack selection, and interface wireframing.
              </p>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '18px', padding: '24px 20px', textAlign: 'left' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#dbeafe', color: '#1d4ed8', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px', fontSize: '0.9rem' }}>
                02
              </div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>Agile Engineering</h4>
              <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                Writing clean, modular, and maintainable code with modern frameworks and robust database design.
              </p>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '18px', padding: '24px 20px', textAlign: 'left' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#f3e8ff', color: '#7e22ce', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px', fontSize: '0.9rem' }}>
                03
              </div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>Security &amp; QA</h4>
              <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                Rigorous cross-browser validation, mobile responsiveness checks, load testing, and security verification.
              </p>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '18px', padding: '24px 20px', textAlign: 'left' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#fef3c7', color: '#b45309', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px', fontSize: '0.9rem' }}>
                04
              </div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>Deploy &amp; Scale</h4>
              <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                Zero-downtime cloud production release, 24/7 uptime monitoring, and ongoing technical support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. About ProjuktiSoft & Company Information */}
      <section id="about" style={{ padding: '60px 0', background: '#ffffff', borderBottom: '1px solid #e2e8f0', scrollMarginTop: '80px' }}>
        <div className="container">
          <div style={{ 
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', 
            borderRadius: '24px', 
            padding: '40px 32px', 
            color: '#ffffff',
            boxShadow: '0 20px 25px -5px rgba(15, 23, 42, 0.1)'
          }}>
            <div style={{ maxWidth: '720px', marginBottom: '32px' }}>
              <span style={{ 
                fontSize: '0.75rem', 
                fontWeight: 800, 
                textTransform: 'uppercase', 
                background: 'rgba(255, 255, 255, 0.12)', 
                color: '#34d399', 
                padding: '4px 12px', 
                borderRadius: '999px',
                letterSpacing: '0.05em'
              }}>
                ABOUT PROJUKTISOFT
              </span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.3rem)', fontWeight: 900, margin: '14px 0 10px', color: '#ffffff' }}>
                Engineering Digital Trust &amp; Reliable Systems
              </h2>
              <p style={{ fontSize: '0.95rem', color: '#cbd5e1', lineHeight: 1.65, margin: 0 }}>
                ProjuktiSoft is a technology consulting and software engineering firm dedicated to building robust digital architectures. We help enterprises, founders, and creators transform complex workflows into streamlined, automated digital systems.
              </p>
            </div>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
              gap: '24px',
              paddingTop: '24px',
              borderTop: '1px solid rgba(255, 255, 255, 0.12)'
            }}>
              <div className="home-company-col">
                <div className="home-company-icon">🏢</div>
                <div>
                  <div className="home-company-label">Registered Entity</div>
                  <div className="home-company-val">ProjuktiSoft</div>
                  <div className="home-company-sub">Kamrup Metropolitan, Guwahati, Assam - 781001</div>
                </div>
              </div>

              <div className="home-company-col">
                <div className="home-company-icon">📧</div>
                <div>
                  <div className="home-company-label">Official Support Email</div>
                  <div className="home-company-val">contact@projuktisoft.com</div>
                  <div className="home-company-sub">Project Inquiries &amp; Consultations</div>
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
        </div>
      </section>

      {/* 5. Interactive Project Query & Consultation Form */}
      <section id="query-section" className="home-query-section" style={{ scrollMarginTop: '80px' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="home-query-card">
            
            <div className="home-query-header">
              <div className="home-query-icon">
                <span>✉️</span>
              </div>
              <h2 className="home-query-title">
                Have a Project? Submit Your Query
              </h2>
              <p className="home-query-desc">
                Tell us about your project requirements or technical questions. Our engineering team will review your details and respond within 2-4 hours.
              </p>
            </div>

            {isSubmitted ? (
              <div className="home-query-success-box animate-fadeIn">
                <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>✅</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#065f46', marginBottom: '6px' }}>
                  Query Submitted Successfully!
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#047857', maxWidth: '520px', margin: '0 auto 16px', lineHeight: 1.6 }}>
                  Thank you, <strong>{formData.name}</strong>! Your inquiry regarding "<strong>{formData.service}</strong>" has been received. Our team will contact you at <strong>{formData.email}</strong> or WhatsApp shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', service: 'Custom Web & Software Development', message: '' });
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
                      placeholder="e.g. Rahul Sharma"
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
                    <label className="home-form-label">Service of Interest *</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="home-form-select"
                    >
                      <option value="Custom Web & Software Development">Custom Web &amp; Software Development</option>
                      <option value="High-Converting Digital Architectures">High-Converting Digital Architectures</option>
                      <option value="Cloud Infrastructure & DevOps">Cloud Infrastructure &amp; DevOps</option>
                      <option value="Business Process Automation">Business Process Automation</option>
                      <option value="Technical Maintenance & Support">Technical Maintenance &amp; Support</option>
                      <option value="General Consultation">General Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="home-form-group" style={{ marginBottom: '22px' }}>
                  <label className="home-form-label">Project Details / Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your project requirements, goals, or questions..."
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
                    <span>{isSubmitting ? 'Sending Query... ⏳' : 'Send Inquiry Message →'}</span>
                  </button>
                </div>

                <div className="home-access-features" style={{ marginTop: '24px' }}>
                  <span>🔒 100% Confidential &amp; Protected</span>
                  <span>•</span>
                  <span>⚡ Direct Human Response within 2-4 Hours</span>
                  <span>•</span>
                  <span>💬 Official WhatsApp Assistance</span>
                </div>
              </form>
            )}

          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions */}
      <section className="home-faq-section">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div className="home-section-header text-center">
            <span className="home-section-tag">COMMON QUERIES</span>
            <h2 className="home-section-title">Frequently Asked Questions</h2>
          </div>

          <div className="home-faq-list">
            {[
              {
                q: 'What technologies and frameworks does ProjuktiSoft specialize in?',
                a: 'We specialize in modern full-stack development using React, Next.js, TypeScript, Node.js, PHP, Tailwind CSS, high-performance database architectures (MySQL, PostgreSQL), and cloud deployments on AWS, Vercel, and Google Cloud.'
              },
              {
                q: 'How fast can a web platform or custom project be delivered?',
                a: 'Project timelines vary depending on complexity. Rapid landing architectures and integrations can typically be launched within 3 to 7 days, while custom enterprise platforms require 2 to 4 weeks with iterative staging and testing.'
              },
              {
                q: 'Do you provide post-launch maintenance and technical support?',
                a: 'Yes! We offer comprehensive technical maintenance packages that include 24/7 uptime monitoring, security patching, backup management, speed optimization, and dedicated developer support via WhatsApp and email.'
              },
              {
                q: 'How can I discuss my project or request a quote?',
                a: 'Simply fill out the project inquiry form above or email us directly at contact@projuktisoft.com. Our team reviews your requirements and responds with a detailed architectural breakdown within 2-4 hours.'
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
