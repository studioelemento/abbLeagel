import { useState, useEffect, useRef } from 'react';
import './Header.css';

const Header = ({ activePage = 'home', onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePracticeOpen, setMobilePracticeOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogoClick = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('home');
    }
  };

  const handleNavClick = (page, e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  const handleSectionClick = (anchor, e) => {
    if (activePage !== 'home' && onNavigate) {
      if (e) e.preventDefault();
      onNavigate('home');
      setTimeout(() => {
        const el = document.querySelector(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
    closeMobileMenu();
  };

  // Practice areas matching exact reference
  const practiceAreas = [
    { title: 'Civil Law', href: '#civil-law' },
    { title: 'Criminal Law', href: '#criminal-law' },
    { title: 'Family Law', href: '#family-law' },
    { title: 'Labour & Industrial Disputes', href: '#labour-law' },
    { title: 'Dispute Resolution & Arbitration', href: '#arbitration' },
    { title: 'Legal Drafting & Documentation', href: '#legal-drafting' },
  ];

  // Handle sticky scroll transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Prevent body scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobilePracticeOpen(false);
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'theme-light' : 'theme-dark'}`}>
        <div className="header-container">
          {/* Brand Logo */}
          <a
            href="#home"
            className="brand-link"
            aria-label="ABV Legal Associates Home"
            onClick={handleLogoClick}
          >
            <div className="logo-box">
              <span className="logo-box-letters">ABV</span>
            </div>
            <div className="brand-text">
              <span className="brand-name">ABV LEGAL ASSOCIATES</span>
              <span className="brand-subtitle">ADVOCATE ABHILASH VIJAY R</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            <div className="nav-item-wrapper">
              <a
                href="#home"
                className={`nav-link ${activePage === 'home' ? 'active' : ''}`}
                onClick={(e) => handleNavClick('home', e)}
              >
                Home
              </a>
            </div>

            <div className="nav-item-wrapper">
              <a
                href="#about"
                className={`nav-link ${activePage === 'about' ? 'active' : ''}`}
                onClick={(e) => handleNavClick('about', e)}
              >
                About
              </a>
            </div>

            {/* Practice Areas with Dropdown */}
            <div
              className="nav-item-wrapper"
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                className={`nav-link ${activePage === 'practice' || dropdownOpen ? 'active' : ''}`}
                onClick={() => onNavigate ? onNavigate('practice') : setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
              >
                Practice Areas
                <svg
                  className={`chevron-icon ${dropdownOpen ? 'rotate' : ''}`}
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

              {dropdownOpen && (
                <div className="dropdown-menu" role="menu">
                  {practiceAreas.map((area, index) => (
                    <a
                      key={index}
                      href={area.href}
                      className="dropdown-item"
                      role="menuitem"
                      onClick={(e) => {
                        setDropdownOpen(false);
                        handleSectionClick(area.href, e);
                      }}
                    >
                      {area.title}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="nav-item-wrapper">
              <a
                href="#contact"
                className={`nav-link ${activePage === 'contact' ? 'active' : ''}`}
                onClick={(e) => handleNavClick('contact', e)}
              >
                Contact
              </a>
            </div>
          </nav>

          {/* Header Right Actions */}
          <div className="header-actions">
            <a href="tel:+919876543210" className="header-phone-link">
              <svg className="phone-icon-svg" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.21 2.2z" />
              </svg>
              <span>+91 98765 43210</span>
            </a>

            <a
              href="#contact"
              className="btn-enquire"
              onClick={(e) => handleNavClick('contact', e)}
            >
              <span>Enquire Now</span>
              <span className="arrow-icon">→</span>
            </a>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`mobile-drawer-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <aside className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`} aria-label="Mobile Navigation">
        {/* Drawer Header */}
        <div className="drawer-header">
          <a
            href="#home"
            className="brand-link"
            onClick={(e) => {
              handleLogoClick(e);
              closeMobileMenu();
            }}
          >
            <div className="logo-box">
              <span className="logo-box-letters">ABV</span>
            </div>
            <div className="brand-text">
              <span className="brand-name" style={{ color: 'var(--color-white)' }}>
                ABV LEGAL ASSOCIATES
              </span>
              <span className="brand-subtitle">ADVOCATE ABHILASH VIJAY R</span>
            </div>
          </a>

          <button
            type="button"
            className="close-btn"
            onClick={closeMobileMenu}
            aria-label="Close mobile menu"
          >
            <svg className="close-icon-svg" viewBox="0 0 24 24" fill="none">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <nav className="mobile-nav-list">
          <div className="mobile-nav-item">
            <a
              href="#home"
              className={`mobile-nav-link ${activePage === 'home' ? 'active' : ''}`}
              onClick={(e) => {
                handleNavClick('home', e);
                closeMobileMenu();
              }}
            >
              Home
            </a>
          </div>

          <div className="mobile-nav-item">
            <a
              href="#about"
              className={`mobile-nav-link ${activePage === 'about' ? 'active' : ''}`}
              onClick={(e) => {
                handleNavClick('about', e);
                closeMobileMenu();
              }}
            >
              About
            </a>
          </div>

          {/* Practice Areas Accordion in Mobile */}
          <div className="mobile-nav-item">
            <button
              type="button"
              className="mobile-nav-link"
              onClick={() => setMobilePracticeOpen(!mobilePracticeOpen)}
              aria-expanded={mobilePracticeOpen}
            >
              <span onClick={() => { onNavigate?.('practice'); closeMobileMenu(); }}>Practice Areas</span>
              <svg
                className={`chevron-icon ${mobilePracticeOpen ? 'rotate' : ''}`}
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
            <div className={`mobile-submenu ${mobilePracticeOpen ? 'expanded' : ''}`}>
              {practiceAreas.map((area, idx) => (
                <a
                  key={idx}
                  href={area.href}
                  className="mobile-sub-item"
                  onClick={(e) => handleSectionClick(area.href, e)}
                >
                  {area.title}
                </a>
              ))}
            </div>
          </div>

          <div className="mobile-nav-item">
            <a
              href="#resources"
              className={`mobile-nav-link ${activePage === 'resources' ? 'active' : ''}`}
              onClick={(e) => handleSectionClick('#resources', e)}
            >
              Legal Resources
            </a>
          </div>

          <div className="mobile-nav-item">
            <a
              href="#contact"
              className={`mobile-nav-link ${activePage === 'contact' ? 'active' : ''}`}
              onClick={(e) => {
                handleNavClick('contact', e);
                closeMobileMenu();
              }}
            >
              Contact
            </a>
          </div>
        </nav>

        {/* Drawer Footer Actions */}
        <div className="drawer-footer">
          <a href="tel:+919876543210" className="drawer-phone-link">
            <svg className="phone-icon-svg" viewBox="0 0 24 24">
              <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.21 2.2z" />
            </svg>
            <span>+91 98765 43210</span>
          </a>

          <a
            href="#contact"
            className="btn-enquire-mobile"
            onClick={(e) => {
              handleNavClick('contact', e);
              closeMobileMenu();
            }}
          >
            <span>Enquire Now</span>
            <span>→</span>
          </a>
        </div>
      </aside>
    </>
  );
};

export default Header;
