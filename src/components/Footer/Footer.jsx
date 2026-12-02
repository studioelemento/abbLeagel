import React, { useState } from 'react';
import './Footer.css';

const Footer = ({ onNavigate }) => {
  // Mobile accordion state (Quick Links open by default as shown in the reference image)
  const [openAccordion, setOpenAccordion] = useState({
    quickLinks: true,
    practiceAreas: false,
    contactInfo: false,
  });

  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleLinkClick = (href, e) => {
    if (!onNavigate) return;
    if (href === '#about') {
      e.preventDefault();
      onNavigate('about');
    } else if (href === '#contact' || href === '#contactus') {
      e.preventDefault();
      onNavigate('contact');
    } else if (href === '#home') {
      e.preventDefault();
      onNavigate('home');
    } else if (href.startsWith('#')) {
      onNavigate('home');
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const quickLinks = [
    { title: 'Home', href: '#home' },
    { title: 'About', href: '#about' },
    { title: 'Practice Areas', href: '#practice-areas' },
    { title: 'Legal Resources', href: '#resources' },
    { title: 'Contact', href: '#contact' },
  ];

  const practiceAreas = [
    { title: 'Civil Law', href: '#civil-law' },
    { title: 'Criminal Law', href: '#criminal-law' },
    { title: 'Family Law', href: '#family-law' },
    { title: 'Labour & Industrial Disputes', href: '#labour-law' },
    { title: 'Dispute Resolution & Arbitration', href: '#arbitration' },
    { title: 'Legal Drafting & Documentation', href: '#legal-drafting' },
  ];

  return (
    <footer className="site-footer">
      {/* Background Architectural Artwork: Courthouse Columns & Lady Justice Scales */}
      <div className="footer-backdrop-art" aria-hidden="true">
        <svg viewBox="0 0 900 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="scalesGlow" cx="680" cy="220" r="280" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B69A62" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#B69A62" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#14243A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="columnGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8ba1be" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#677f9e" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#14243A" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="goldShine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e5cf9c" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#B69A62" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#7a6237" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* Ambient Glow */}
          <circle cx="680" cy="220" r="280" fill="url(#scalesGlow)" />

          {/* Classical Courthouse Fluted Columns */}
          {/* Column 1 */}
          <rect x="220" y="40" width="34" height="24" rx="2" fill="url(#columnGrad)" />
          <path d="M216 64 H258 V80 H216 Z" fill="url(#columnGrad)" />
          <path d="M222 80 H252 V540 H222 Z" fill="url(#columnGrad)" />
          <line x1="229" y1="80" x2="229" y2="540" stroke="#14243A" strokeWidth="2" opacity="0.6" />
          <line x1="237" y1="80" x2="237" y2="540" stroke="#14243A" strokeWidth="2" opacity="0.6" />
          <line x1="245" y1="80" x2="245" y2="540" stroke="#14243A" strokeWidth="2" opacity="0.6" />
          <path d="M214 540 H260 V560 H214 Z" fill="url(#columnGrad)" />

          {/* Column 2 */}
          <rect x="360" y="20" width="44" height="28" rx="2" fill="url(#columnGrad)" />
          <path d="M354 48 H410 V68 H354 Z" fill="url(#columnGrad)" />
          <path d="M362 68 H402 V550 H362 Z" fill="url(#columnGrad)" />
          <line x1="372" y1="68" x2="372" y2="550" stroke="#14243A" strokeWidth="2.5" opacity="0.6" />
          <line x1="382" y1="68" x2="382" y2="550" stroke="#14243A" strokeWidth="2.5" opacity="0.6" />
          <line x1="392" y1="68" x2="392" y2="550" stroke="#14243A" strokeWidth="2.5" opacity="0.6" />
          <path d="M352 550 H412 V575 H352 Z" fill="url(#columnGrad)" />

          {/* Courthouse Architrave / Ceiling Beam */}
          <path d="M180 30 H520 V50 H180 Z" fill="url(#columnGrad)" />
          <path d="M190 50 H510 V62 H190 Z" fill="url(#columnGrad)" opacity="0.5" />

          {/* Scales of Justice & Lady Justice Silhouette on the right */}
          <g transform="translate(620, 80) scale(0.95)">
            {/* Balance Beam Top Finial */}
            <circle cx="90" cy="40" r="8" fill="url(#goldShine)" />
            <rect x="87" y="48" width="6" height="280" rx="3" fill="url(#goldShine)" />

            {/* Central Pillar Base / Pedestal */}
            <path d="M40 328 H140 V344 H40 Z" fill="url(#goldShine)" />
            <path d="M55 316 H125 V328 H55 Z" fill="url(#goldShine)" />

            {/* Horizontal Balance Crossbeam */}
            <path d="M-30 68 C20 62, 160 62, 210 68" stroke="url(#goldShine)" strokeWidth="5" strokeLinecap="round" />
            <circle cx="-30" cy="68" r="6" fill="url(#goldShine)" />
            <circle cx="210" cy="68" r="6" fill="url(#goldShine)" />
            <circle cx="90" cy="65" r="7" fill="url(#goldShine)" />

            {/* Left Pan Chains & Pan */}
            <line x1="-30" y1="72" x2="-65" y2="155" stroke="url(#goldShine)" strokeWidth="1.8" />
            <line x1="-30" y1="72" x2="5" y2="155" stroke="url(#goldShine)" strokeWidth="1.8" />
            <path d="M-72 155 C-72 178, 12 178, 12 155 Z" fill="url(#goldShine)" />

            {/* Right Pan Chains & Pan */}
            <line x1="210" y1="72" x2="175" y2="155" stroke="url(#goldShine)" strokeWidth="1.8" />
            <line x1="210" y1="72" x2="245" y2="155" stroke="url(#goldShine)" strokeWidth="1.8" />
            <path d="M168 155 C168 178, 252 178, 252 155 Z" fill="url(#goldShine)" />

            {/* Lady Justice Classical Robe Silhouette */}
            <path
              d="M75 140 C75 110, 105 110, 105 140 C118 165, 125 210, 115 270 C105 320, 110 340, 110 340 L70 340 C70 340, 75 320, 65 270 C55 210, 62 165, 75 140 Z"
              fill="url(#goldShine)"
              opacity="0.25"
            />
          </g>
        </svg>
      </div>

      <div className="footer-container">
        {/* ========================================================
            DESKTOP VIEW: 4-Column Layout
        ======================================================== */}
        <div className="footer-main-grid">
          {/* Column 1: Brand Info */}
          <div className="footer-brand-col">
            <a
              href="#home"
              className="footer-logo-wrap"
              aria-label="ABV Legal Associates Home"
              onClick={(e) => handleLinkClick('#home', e)}
            >
              <div className="footer-logo-box">
                <span className="footer-logo-letters">ABV</span>
              </div>
              <div className="footer-brand-titles">
                <span className="footer-brand-name">ABV LEGAL ASSOCIATES</span>
                <span className="footer-brand-subtitle">ADVOCATE ABHILASH VIJAY</span>
              </div>
            </a>
            <p className="footer-brand-desc">
              Legal guidance and representation for individuals, families and businesses in
              Thiruvananthapuram and across Kerala.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <div className="footer-gold-bar"></div>
            <ul className="footer-links-list">
              {quickLinks.map((item, idx) => (
                <li key={idx} className="footer-link-item">
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(item.href, e)}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Practice Areas */}
          <div className="footer-col">
            <h4 className="footer-col-title">Practice Areas</h4>
            <div className="footer-gold-bar"></div>
            <ul className="footer-links-list">
              {practiceAreas.map((item, idx) => (
                <li key={idx} className="footer-link-item">
                  <a href={item.href}>{item.title}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contact Information</h4>
            <div className="footer-gold-bar"></div>
            <ul className="footer-contact-list">
              {/* Location */}
              <li className="contact-entry">
                <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <div className="contact-text-block">
                  <span>District Court, Vanchiyoor</span>
                  <span>Thiruvananthapuram</span>
                  <span>Kerala, India</span>
                </div>
              </li>

              {/* Phone */}
              <li className="contact-entry">
                <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.21 2.2z" />
                </svg>
                <div className="contact-text-block">
                  <a href="tel:+919876543210">+91 98765 43210</a>
                  <span className="contact-hours">(Mon – Sat, 10:00 AM – 6:00 PM)</span>
                </div>
              </li>

              {/* Email */}
              <li className="contact-entry">
                <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                <div className="contact-text-block">
                  <a href="mailto:info@abvlegalassociates.in">info@abvlegalassociates.in</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Desktop Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-copyright">
            © 2024 ABV Legal Associates. All rights reserved.
          </div>

          <div className="footer-legal-links">
            <a href="#privacy">Privacy Policy</a>
            <span className="legal-divider">|</span>
            <a href="#terms">Terms of Use</a>
            <span className="legal-divider">|</span>
            <a href="#disclaimer">Disclaimer</a>
          </div>

          <div className="footer-social-icons">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="LinkedIn Profile"
            >
              <svg viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z" />
              </svg>
            </a>
            <a
              href="#directions"
              className="social-btn"
              aria-label="Find Directions to Office"
            >
              <svg viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
            </a>
          </div>
        </div>

        {/* ========================================================
            MOBILE VIEW (Matches exact mobile mockup)
        ======================================================== */}
        <div className="footer-mobile-view">
          {/* Mobile Brand Header */}
          <div className="mobile-brand-section">
            <a
              href="#home"
              className="footer-logo-wrap"
              aria-label="ABV Legal Associates Home"
              onClick={(e) => handleLinkClick('#home', e)}
            >
              <div className="footer-logo-box">
                <span className="footer-logo-letters">ABV</span>
              </div>
              <div className="footer-brand-titles">
                <span className="footer-brand-name">ABV LEGAL ASSOCIATES</span>
                <span className="footer-brand-subtitle">ADVOCATE ABHILASH VIJAY</span>
              </div>
            </a>
            <p className="mobile-brand-desc">
              Legal guidance and representation for individuals, families and businesses in
              Thiruvananthapuram and across Kerala.
            </p>
          </div>

          {/* Accordions */}
          <div className="mobile-accordions-group">
            {/* Accordion 1: Quick Links */}
            <div className="mobile-accordion-item">
              <button
                type="button"
                className="mobile-accordion-header"
                onClick={() => toggleAccordion('quickLinks')}
                aria-expanded={openAccordion.quickLinks}
              >
                <span>Quick Links</span>
                <svg
                  className={`mobile-accordion-chevron ${openAccordion.quickLinks ? 'open' : ''}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div className={`mobile-accordion-body ${openAccordion.quickLinks ? 'open' : ''}`}>
                <ul className="footer-links-list">
                  {quickLinks.map((item, idx) => (
                    <li key={idx} className="footer-link-item">
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(item.href, e)}
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Accordion 2: Practice Areas */}
            <div className="mobile-accordion-item">
              <button
                type="button"
                className="mobile-accordion-header"
                onClick={() => toggleAccordion('practiceAreas')}
                aria-expanded={openAccordion.practiceAreas}
              >
                <span>Practice Areas</span>
                <svg
                  className={`mobile-accordion-chevron ${openAccordion.practiceAreas ? 'open' : ''}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div className={`mobile-accordion-body ${openAccordion.practiceAreas ? 'open' : ''}`}>
                <ul className="footer-links-list">
                  {practiceAreas.map((item, idx) => (
                    <li key={idx} className="footer-link-item">
                      <a href={item.href}>{item.title}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Accordion 3: Contact Information */}
            <div className="mobile-accordion-item">
              <button
                type="button"
                className="mobile-accordion-header"
                onClick={() => toggleAccordion('contactInfo')}
                aria-expanded={openAccordion.contactInfo}
              >
                <span>Contact Information</span>
                <svg
                  className={`mobile-accordion-chevron ${openAccordion.contactInfo ? 'open' : ''}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div className={`mobile-accordion-body ${openAccordion.contactInfo ? 'open' : ''}`}>
                <ul className="footer-contact-list">
                  <li className="contact-entry">
                    <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    <div className="contact-text-block">
                      <span>District Court, Vanchiyoor</span>
                      <span>Thiruvananthapuram, Kerala, India</span>
                    </div>
                  </li>
                  <li className="contact-entry">
                    <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.21 2.2z" />
                    </svg>
                    <div className="contact-text-block">
                      <a href="tel:+919876543210">+91 98765 43210</a>
                      <span className="contact-hours">(Mon – Sat, 10:00 AM – 6:00 PM)</span>
                    </div>
                  </li>
                  <li className="contact-entry">
                    <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                    <div className="contact-text-block">
                      <a href="mailto:info@abvlegalassociates.in">info@abvlegalassociates.in</a>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Quick Action Circular Buttons (Call, Email, Directions, LinkedIn) */}
          <div className="mobile-quick-actions">
            <a href="tel:+919876543210" className="quick-action-btn">
              <div className="action-circle-icon">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <span className="action-label">Call</span>
            </a>

            <a href="mailto:info@abvlegalassociates.in" className="quick-action-btn">
              <div className="action-circle-icon">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <span className="action-label">Email</span>
            </a>

            <a href="#directions" className="quick-action-btn">
              <div className="action-circle-icon">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <span className="action-label">Directions</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="quick-action-btn"
            >
              <div className="action-circle-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z" />
                </svg>
              </div>
              <span className="action-label">LinkedIn</span>
            </a>
          </div>

          {/* Mobile Footer Bottom */}
          <div className="mobile-footer-bottom">
            <div className="footer-copyright">
              © 2024 ABV Legal Associates. All rights reserved.
            </div>
            <div className="footer-legal-links">
              <a href="#privacy">Privacy Policy</a>
              <span className="legal-divider">|</span>
              <a href="#terms">Terms of Use</a>
              <span className="legal-divider">|</span>
              <a href="#disclaimer">Disclaimer</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
