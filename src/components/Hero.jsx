import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Briefcase,
  FileText,
  Phone,
  Copy,
  Check
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';
import { personalInfo, stats, dynamicExperience } from '../data/portfolioData';

export function Hero({ onOpenResume, showToast }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      if (showToast) showToast('Email address copied to clipboard!');
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      if (showToast) showToast('Unable to copy automatically. Please copy manually.');
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-background-effects">
        <div className="glow-orb glow-orb-1"></div>
        <div className="glow-orb glow-orb-2"></div>
        <div className="grid-overlay"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          {/* Status Badge */}
          <div className="hero-badge animate-fade-in">
            <span className="pulsing-dot"></span>
            <span className="badge-text">
              Available for Frontend Roles • {dynamicExperience.fullLabel} Experience (Since March 20, 2024)
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">{personalInfo.fullName}</span>
          </h1>

          <h2 className="hero-role-title">
            Frontend Developer <span className="text-accent">(React.js)</span>
          </h2>

          {/* Core Tech Stack Strip */}
          <div className="hero-stack-strip" aria-label="Core Technologies">
            {personalInfo.coreStackPills.map((tech) => (
              <span key={tech} className="hero-stack-item">
                <span className="stack-dot">•</span> {tech}
              </span>
            ))}
          </div>

          <p className="hero-description">
            Passionate frontend engineer with <strong>{dynamicExperience.fullLabel} of experience</strong>{' '}
            (started March 20, 2024) building responsive, mission-critical enterprise web applications at{' '}
            <strong>{personalInfo.company}</strong>. Proven expertise in translating UI/UX wireframes into reusable
            React component architectures, integrating RESTful APIs with role-based JWT security, and engineering
            client-side Excel (SheetJS) &amp; PDF (jsPDF) reporting engines.
          </p>

          {/* Location & Relocation Chips */}
          <div className="hero-chips">
            <div className="hero-chip">
              <Briefcase size={14} className="text-accent" />
              <span>{personalInfo.company}</span>
            </div>
            <div className="hero-chip">
              <MapPin size={14} className="text-accent" />
              <span>
                {personalInfo.location} ({personalInfo.relocation})
              </span>
            </div>
          </div>

          {/* Direct Contact & Social Bar */}
          <div className="hero-contact-bar">
            <div className="hero-contact-pill">
              <Mail size={14} className="text-accent" />
              <a href={`mailto:${personalInfo.email}`} className="hero-contact-link">
                {personalInfo.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="hero-inline-copy-btn"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copiedEmail ? <Check size={13} className="text-success" /> : <Copy size={13} />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a href={`tel:${personalInfo.phone}`} className="hero-contact-pill hero-contact-pill--link">
              <Phone size={14} className="text-accent" />
              <span>{personalInfo.phone}</span>
            </a>

            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-contact-pill hero-contact-pill--link"
            >
              <LinkedinIcon size={14} className="text-accent" />
              <span>LinkedIn</span>
            </a>

            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-contact-pill hero-contact-pill--link"
            >
              <GithubIcon size={14} className="text-accent" />
              <span>GitHub</span>
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary btn-lg">
              Explore Projects <ArrowRight size={18} />
            </a>
            <a
              href="/Narasimha_Reddy_Resume.pdf"
              download="Narasimha_Reddy_Resume.pdf"
              className="btn btn-outline btn-lg d-flex align-center gap-2"
              onClick={() => showToast && showToast('Downloading Narasimha Reddy Resume (PDF)...')}
            >
              <Download size={18} /> Download CV (PDF)
            </a>
            <button
              onClick={onOpenResume}
              className="btn btn-secondary btn-lg d-flex align-center gap-2"
            >
              <FileText size={18} /> View CV Online
            </button>
            <a href="#contact" className="btn btn-secondary btn-lg">
              <Mail size={18} /> Contact Me
            </a>
          </div>

          {/* Stats Counters */}
          <div className="hero-stats-grid">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-card">
                <div className={`stat-value gradient-text ${stat.isLongText ? 'stat-value--text' : ''}`}>{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-sub">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Visual Avatar Card */}
        <div className="hero-visual">
          <div className="avatar-card-wrapper">
            <div className="avatar-glow-ring"></div>
            <div className="avatar-card">
              <div className="avatar-img-container">
                <img
                  src={personalInfo.avatarUrl}
                  alt={`${personalInfo.fullName} - Frontend Developer`}
                  className="avatar-img"
                  loading="eager"
                />
                <div className="avatar-overlay-gradient"></div>
              </div>

              {/* Interactive Floating Tech Chips */}
              <div className="floating-chip chip-top-left">
                <span className="chip-icon">⚛️</span>
                <span className="chip-text">React.js Specialist</span>
              </div>

              <div className="floating-chip chip-top-right">
                <span className="chip-icon">⚡</span>
                <span className="chip-text">Fast REST APIs</span>
              </div>

              <div className="floating-chip chip-bottom-left">
                <span className="chip-icon">📡</span>
                <span className="chip-text">Telecom VAS &amp; OTA</span>
              </div>

              <div className="floating-chip chip-bottom-right">
                <span className="chip-icon">🎯</span>
                <span className="chip-text">BSNL Enterprise Scale</span>
              </div>
              {/* Bottom Status Card */}
              <div className="avatar-status-pill">
                <div className="avatar-status-indicator"></div>
                <div className="avatar-status-text">
                  <strong>Currently at {personalInfo.company}</strong>
                  <span>Building Enterprise Telecom Web Portals</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
