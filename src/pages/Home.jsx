import React, { useState, useEffect } from 'react';
import { MetaPixel } from '../components/MetaPixel';

export default function Home({ onNavigate }) {
  const [activeFaq, setActiveFaq] = useState(0);
  const [accessQuery, setAccessQuery] = useState('');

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

  return (
    <div className="home-page light-mode-root">
      
      {/* 1. Hero Header */}
      <header className="home-hero-section">
        <div className="container">
          <div className="home-hero-badge-pill">
            <span className="live-dot"></span>
            <span>⚡ 100% INSTANT DIGITAL ACCESS • VERIFIED PLATFORM</span>
          </div>

          <h1 className="home-hero-title">
            Official Store • <span className="home-gradient-text">Verified Digital Learning &amp; Frameworks</span>
          </h1>

          <p className="home-hero-subtitle">
            Direct instant access courses, practical step-by-step blueprints, and high-impact digital tools. Built for ambitious digital creators, learners, and professionals.
          </p>

          <div className="home-trust-matrix-row">
            <div className="home-trust-item">
              <span className="trust-icon">⭐</span>
              <span><strong>4.9/5 Rating</strong> (25,000+ Downloads)</span>
            </div>
            <div className="home-trust-item">
              <span className="trust-icon">🔒</span>
              <span><strong>Cashfree Bank-Grade 256-Bit SSL</strong> (UPI / Cards)</span>
            </div>
            <div className="home-trust-item">
              <span className="trust-icon">⚡</span>
              <span><strong>100% Instant Delivery</strong> to Email &amp; WhatsApp</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Customer Instant Download & Access Portal (Competitor-Protected) */}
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

      {/* 3. Why Choose ProjuktiSoft (Trust Section in Clean Light Mode) */}
      <section className="home-why-section">
        <div className="container">
          <div className="home-section-header text-center">
            <span className="home-section-tag">UNCOMPROMISING QUALITY</span>
            <h2 className="home-section-title">Why 25,000+ Students Trust ProjuktiSoft</h2>
            <p className="home-section-subtitle">
              Engineered for genuine results, seamless smartphone access, and friction-free instant delivery.
            </p>
          </div>

          <div className="home-why-grid">
            <div className="home-why-card">
              <div className="why-icon-box bg-emerald">
                <span>⚡</span>
              </div>
              <h3 className="why-title">100% Instant Delivery</h3>
              <p className="why-desc">
                Payment confirm hote hi direct download link aapki screen par display hota hai, plus instant backup link Email aur WhatsApp par bhej diya jata hai.
              </p>
            </div>

            <div className="home-why-card">
              <div className="why-icon-box bg-blue">
                <span>🔒</span>
              </div>
              <h3 className="why-title">Bank-Grade 256-Bit SSL</h3>
              <p className="why-desc">
                Payment processing Cashfree ke verified 256-bit secure gateway se hoti hai. GPay, PhonePe, Paytm, UPI, Cards sabhi fully protected hain.
              </p>
            </div>

            <div className="home-why-card">
              <div className="why-icon-box bg-purple">
                <span>📱</span>
              </div>
              <h3 className="why-title">Universal Smartphone Friendly</h3>
              <p className="why-desc">
                Har guide, video module aur resource kisi bhi device par smoothly open hota hai—Android, iPhone, iPad ya PC. No complex setup needed.
              </p>
            </div>

            <div className="home-why-card">
              <div className="why-icon-box bg-amber">
                <span>💬</span>
              </div>
              <h3 className="why-title">Dedicated WhatsApp Support</h3>
              <p className="why-desc">
                Agar payment ya access mein koi bhi doubt ho, hamari dedicated support team 24 hours ke andar WhatsApp par direct help provide karti hai.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Authentic Reviews Showcase (Competitor-Protected: No niche/product leaks) */}
      <section className="home-reviews-section">
        <div className="container">
          <div className="home-section-header text-center">
            <span className="home-section-tag">STUDENT &amp; CREATOR VOICES</span>
            <h2 className="home-section-title">Trusted By 25,000+ Across India</h2>
          </div>

          <div className="home-reviews-grid">
            <div className="home-review-card">
              <div className="home-review-stars">⭐⭐⭐⭐⭐</div>
              <p className="home-review-text">
                “Super fast delivery! Payment hone ke 10 second ke andar direct download link mil gaya. Course structure aur practical step-by-step videos kaafi helpful aur well-organized hain.”
              </p>
              <div className="home-review-author">
                <div className="author-avatar bg-blue">RS</div>
                <div>
                  <strong>Rahul S.</strong>
                  <span>Digital Content Creator • Verified Buyer</span>
                </div>
              </div>
            </div>

            <div className="home-review-card">
              <div className="home-review-stars">⭐⭐⭐⭐⭐</div>
              <p className="home-review-text">
                “Clear explanation aur practical frameworks. Jo cheez promise ki thi bilkul wahi deliver ki gayi. WhatsApp support team ne doubt bhi jaldi clarify kar diya.”
              </p>
              <div className="home-review-author">
                <div className="author-avatar bg-emerald">DB</div>
                <div>
                  <strong>Dimpu B.</strong>
                  <span>Aspirant &amp; Learner • Verified Buyer</span>
                </div>
              </div>
            </div>

            <div className="home-review-card">
              <div className="home-review-stars">⭐⭐⭐⭐⭐</div>
              <p className="home-review-text">
                “Instant cloud access and clean files. Mobile par bina kisi problem ke open ho gaye. Highly recommended platform for practical digital resources.”
              </p>
              <div className="home-review-author">
                <div className="author-avatar bg-cyan">AK</div>
                <div>
                  <strong>Ankit K.</strong>
                  <span>Creator &amp; Professional • Verified Buyer</span>
                </div>
              </div>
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
                q: 'Agar download mein koi dikkat aayi toh kahan contact karein?',
                a: 'Aap turant hamari support team se WhatsApp ya support@projuktisoft.shop par contact kar sakte hain. Hum 24 hours ke andar query resolve karte hain.'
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
