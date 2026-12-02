import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, FileText, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { BrandAvatar } from './BrandAvatar';

export function Navbar({ theme, toggleTheme, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile drawer is open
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

  // Close drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Contact', href: '#contact', id: 'contact' }
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Brand */}
        <a href="#hero" className="brand-logo" aria-label={`${personalInfo.fullName} Home`} onClick={handleLinkClick}>
          <BrandAvatar />
          <div className="brand-text">
            <span className="brand-name">{personalInfo.fullName.toUpperCase()}</span>
            <span className="brand-tag">Frontend Developer</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav" aria-label="Primary Navigation">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right CTA & Controls */}
        <div className="nav-actions">
          <button 
            onClick={toggleTheme} 
            className="theme-toggle-btn"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button 
            onClick={onOpenResume} 
            className="btn btn-sm btn-outline d-none-mobile d-flex align-center gap-1"
          >
            <FileText size={15} /> Resume
          </button>

          <a href="#contact" className="btn btn-sm btn-primary d-none-mobile">
            Hire Me
          </a>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop & Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <span className="text-muted text-xs font-mono uppercase tracking-wider">Navigation Menu</span>
              <button 
                className="modal-close-btn" 
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
            <ul className="mobile-nav-links">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`} 
                    onClick={handleLinkClick}
                  >
                    <span>{link.name}</span>
                    <span className="nav-indicator">→</span>
                  </a>
                </li>
              ))}
              <li className="mobile-nav-cta">
                <a 
                  href="/Narasimha_Reddy_Resume.pdf" 
                  download="Narasimha_Reddy_Resume.pdf"
                  className="btn btn-primary w-100 mb-2 d-flex align-center justify-center gap-1"
                  onClick={handleLinkClick}
                >
                  <Download size={16} /> Download Resume (PDF)
                </a>
                <button 
                  onClick={() => { setMobileMenuOpen(false); onOpenResume(); }} 
                  className="btn btn-outline w-100 mb-2 d-flex align-center justify-center gap-1"
                >
                  <FileText size={16} /> View CV Online
                </button>
                <a href="#contact" className="btn btn-secondary w-100 text-center" onClick={handleLinkClick}>
                  Get in Touch
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}

