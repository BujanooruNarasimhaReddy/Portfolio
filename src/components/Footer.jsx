import React from 'react';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';
import { personalInfo, dynamicExperience } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-wrapper">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand-logo mb-2">
              <div className="brand-icon">
                <span>NR</span>
              </div>
              <div className="brand-text">
                <span className="brand-name">BUJANOORU NARASIMHA REDDY</span>
                <span className="brand-tag">Frontend Developer</span>
              </div>
            </div>
            <p className="footer-bio">
              Frontend Developer (React.js) with {dynamicExperience.fullLabel} of experience (since March 20, 2024) building mission-critical enterprise web applications, REST APIs, and scalable BSNL telecom portals.
            </p>
          </div>

          <div className="footer-links-group">
            <h5 className="footer-heading">Navigation</h5>
            <ul className="footer-nav-list">
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills Matrix</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#projects">Telecom Projects</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="/Narasimha_Reddy_Resume.pdf" download="Narasimha_Reddy_Resume.pdf">Resume (PDF)</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-contact-group">
            <h5 className="footer-heading">Direct Contact</h5>
            <ul className="footer-contact-list">
              <li>
                <Mail size={14} className="text-accent" />
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </li>
              <li>
                <Phone size={14} className="text-accent" />
                <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
              </li>
              <li>
                <MapPin size={14} className="text-accent" />
                <span>{personalInfo.location}</span>
              </li>
              <li>
                <LinkedinIcon size={14} className="text-accent" />
                <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn Profile
                </a>
              </li>
              <li>
                <GithubIcon size={14} className="text-accent" />
                <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer">
                  GitHub Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copy">
            © 2026 Narasimha Reddy. All rights reserved.
          </div>

          <button 
            onClick={scrollToTop} 
            className="back-to-top-btn"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
