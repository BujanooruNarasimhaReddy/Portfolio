import React, { useState, useEffect } from 'react';
import {
  X, Printer, Download,
  ExternalLink, Link2, Check, Sparkles, FileText
} from 'lucide-react';
import {
  personalInfo,
  skillCategories,
  experienceData,
  projectsData,
  educationData,
  dynamicExperience
} from '../data/portfolioData';

function BoldPrefixText({ text }) {
  const colonIdx = text.indexOf(':');
  if (colonIdx === -1 || colonIdx > 55) {
    return <>{text}</>;
  }
  const prefix = text.slice(0, colonIdx + 1);
  const rest = text.slice(colonIdx + 1);
  return (
    <>
      <strong>{prefix}</strong>
      {rest}
    </>
  );
}

export function ResumeModal({ isOpen, onClose, showToast }) {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isLocal =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  const currentPortfolioUrl =
    !isLocal && typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : personalInfo.portfolioUrl;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyPortfolioLink = async () => {
    try {
      await navigator.clipboard.writeText(currentPortfolioUrl);
      setCopiedLink(true);
      if (showToast) showToast('Direct portfolio link copied to clipboard!');
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      if (showToast) showToast('Unable to copy automatically. Please copy manually.');
    }
  };

  const primaryExp = experienceData[0];
  const primaryProject = projectsData[0];
  const continuedProjects = projectsData.slice(1);
  const primaryEdu = educationData[0];

  return (
    <div
      className="modal-backdrop resume-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-heading"
    >
      <div className="modal-container resume-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Modal Top Header Controls */}
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="badge badge-accent">Curriculum Vitae</span>
            <h3 id="resume-modal-heading" className="modal-title">
              {personalInfo.name} - Frontend Developer
            </h3>
          </div>
          <div className="modal-header-actions">
            <a
              href={personalInfo.resumeUrl}
              download="Narasimha_Reddy_Resume.pdf"
              className="btn btn-sm btn-primary d-flex align-center gap-1"
              onClick={() => showToast && showToast('Downloading Official Resume (PDF)...')}
            >
              <Download size={15} /> Download PDF
            </a>
            <button
              className="btn btn-sm btn-outline d-flex align-center gap-1"
              onClick={handlePrint}
              title="Print document or Save as PDF"
            >
              <Printer size={15} /> Print / Save as PDF
            </button>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline d-flex align-center gap-1"
              title="Open full PDF in a new browser tab"
            >
              <ExternalLink size={14} /> Open PDF
            </a>
            <button
              className="btn btn-sm btn-outline d-flex align-center gap-1"
              onClick={handleCopyPortfolioLink}
              title="Copy portfolio URL to send to recruiters"
            >
              {copiedLink ? <Check size={14} className="text-success" /> : <Link2 size={14} />}
              <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
            </button>
            <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Top Direct Link Banner for Recruiters */}
        <div className="resume-direct-link-banner">
          <div className="resume-banner-content">
            <div className="resume-banner-title">
              <Sparkles size={15} className="text-accent flex-shrink-0" />
              <span className="text-xs font-semibold">Official 2-Page Resume Documents:</span>
            </div>
            <div className="resume-banner-pills">
              <a
                href="/Narasimha_Reddy_Resume.pdf"
                download="Narasimha_Reddy_Resume.pdf"
                className="badge badge-primary d-flex align-center gap-1"
              >
                <FileText size={12} /> Official Resume (PDF)
              </a>
              <a
                href="/B_Narasimha_Reddy_Resume.pdf"
                download="B_Narasimha_Reddy_Resume.pdf"
                className="badge badge-outline d-flex align-center gap-1"
              >
                <FileText size={12} /> B_Narasimha_Reddy_Resume (PDF)
              </a>
              <a
                href="/Narasimha_Reddy_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="badge badge-outline d-flex align-center gap-1"
              >
                <ExternalLink size={11} /> Open in Tab
              </a>
              <button
                onClick={handleCopyPortfolioLink}
                className="badge badge-outline d-flex align-center gap-1"
                title="Copy direct portfolio link"
              >
                {copiedLink ? <Check size={11} className="text-success" /> : <Link2 size={11} />}
                <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Modal Printable Body: Modern 2-Page Layout */}
        <div className="modal-body resume-modal-body" id="printable-resume">
          {/* ================= PAGE 1 ================= */}
          <div className="cv-page cv-page-1">
            {/* Header with Circular Photo & Experience Pill */}
            <div className="cv-header">
              <div className="cv-header-identity">
                <img
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.name}
                  className="cv-avatar"
                />
                <div className="cv-header-info">
                  <div className="cv-header-top-row">
                    <div>
                      <div className="cv-name">{personalInfo.fullName.toUpperCase()}</div>
                      <div className="cv-role">{personalInfo.role}</div>
                    </div>
                    <div className="cv-exp-pill">
                      <span className="cv-exp-pill-dot"></span>
                      <span>{dynamicExperience.fullLabel.toUpperCase()} EXPERIENCE</span>
                    </div>
                  </div>
                  <div className="cv-contact-line">
                    <span><strong>Phone:</strong> {personalInfo.phone}</span>
                    <span className="cv-sep">|</span>
                    <span>
                      <strong>Email:</strong>{' '}
                      <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                    </span>
                    <span className="cv-sep">|</span>
                    <span><strong>Location:</strong> {personalInfo.location}</span>
                  </div>
                  <div className="cv-contact-line" style={{ marginTop: '3px' }}>
                    <span>
                      <strong>Portfolio:</strong>{' '}
                      <a href={personalInfo.portfolioUrl} target="_blank" rel="noopener noreferrer">
                        narasimhareddy-portfolio.netlify.app
                      </a>
                    </span>
                    <span className="cv-sep">|</span>
                    <span>
                      <strong>LinkedIn:</strong>{' '}
                      <a href={personalInfo.socials.linkedin} target="_blank" rel="noopener noreferrer">
                        linkedin.com/in/bujanooru-narasimha
                      </a>
                    </span>
                    <span className="cv-sep">|</span>
                    <span>
                      <strong>GitHub:</strong>{' '}
                      <a href={personalInfo.socials.github} target="_blank" rel="noopener noreferrer">
                        github.com/BujanooruNarasimhaReddy
                      </a>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="cv-header-accent-bar"></div>

            {/* Professional Summary */}
            <div className="cv-section-bar">
              <span className="cv-section-title">PROFESSIONAL SUMMARY</span>
            </div>
            <div className="cv-summary-card">
              <strong>{personalInfo.role}</strong> with <strong>{dynamicExperience.fullLabel} of experience</strong>{' '}
              (since March 20, 2024) designing and delivering responsive, mission-critical enterprise web applications using
              React.js, JavaScript (ES6+), Redux, and TanStack Query. Proven expertise in translating UI/UX wireframes into
              modular component architectures, integrating RESTful APIs with JWT and Role-Based Access Control (RBAC), building
              real-time telemetry dashboards, and engineering client-side Excel (SheetJS) and PDF (jsPDF) reporting engines for
              large-scale BSNL telecom portals across 54.8M+ devices.
            </div>

            {/* Technical Skills Table */}
            <div className="cv-section-bar">
              <span className="cv-section-title">TECHNICAL SKILLS</span>
            </div>
            <div className="cv-skills-table">
              {skillCategories.map((cat) => (
                <div key={cat.id} className="cv-skills-row">
                  <div className="cv-skills-label">{cat.title}</div>
                  <div className="cv-skills-values">
                    {cat.skills.map((skill) => (
                      <span key={skill.name} className="cv-skill-pill">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Work Experience */}
            <div className="cv-section-bar">
              <span className="cv-section-title">WORK EXPERIENCE</span>
            </div>
            <div className="cv-exp-block">
              <div className="cv-exp-header">
                <span className="cv-exp-role">
                  {primaryExp.role} — {primaryExp.company}, {primaryExp.location}
                </span>
                <span className="cv-exp-period-pill">
                  {primaryExp.period} ({primaryExp.duration})
                </span>
              </div>
              <ul className="cv-bullet-list">
                {primaryExp.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Enterprise Telecom Portals — Project 1 */}
            <div className="cv-section-bar">
              <span className="cv-section-title">
                ENTERPRISE TELECOM PORTALS (BSNL &amp; PYRO HOLDINGS PVT. LTD.) — KEY PROJECTS
              </span>
            </div>

            <div className="cv-project-card">
              <div className="cv-proj-header">
                <div className="cv-proj-title">{primaryProject.title}</div>
                <span className="cv-proj-period">{primaryProject.period}</span>
              </div>
              <div className="cv-proj-sub">
                Role: {primaryProject.role} | Client: {primaryProject.client} | Stack: {primaryProject.techStack}
              </div>
              <p className="cv-proj-intro">{primaryProject.description}</p>
              <ul className="cv-bullet-list">
                {primaryProject.deliverables.map((item, idx) => (
                  <li key={idx}>
                    <BoldPrefixText text={item} />
                  </li>
                ))}
              </ul>
              {primaryProject.modulesSummary && (
                <div className="cv-modules-banner">
                  <strong>{primaryProject.modulesSummaryLabel}</strong> {primaryProject.modulesSummary}
                </div>
              )}
            </div>

            {/* Page 1 Footer */}
            <div className="cv-footer">
              <span>
                {personalInfo.fullName} — {personalInfo.role} •{' '}
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </span>
              <span>Page 1 of 2</span>
            </div>
          </div>

          {/* ================= PAGE 2 ================= */}
          <div className="cv-page cv-page-2">
            <div className="cv-section-bar" style={{ marginTop: 0 }}>
              <span className="cv-section-title">
                ENTERPRISE TELECOM PORTALS — KEY PROJECTS (CONTINUED)
              </span>
            </div>

            {continuedProjects.map((project) => (
              <div key={project.id} className="cv-project-card">
                <div className="cv-proj-header">
                  <div className="cv-proj-title">{project.title}</div>
                  <span className="cv-proj-period">{project.period}</span>
                </div>
                <div className="cv-proj-sub">
                  Role: {project.role}
                  {project.client ? ` | Client: ${project.client}` : ''}
                  {` | Stack: ${project.techStack}`}
                </div>
                <p className="cv-proj-intro">{project.description}</p>
                <ul className="cv-bullet-list">
                  {project.deliverables.map((item, idx) => (
                    <li key={idx}>
                      <BoldPrefixText text={item} />
                    </li>
                  ))}
                </ul>
                {project.modulesSummary && (
                  <div className="cv-modules-banner">
                    <strong>{project.modulesSummaryLabel}</strong> {project.modulesSummary}
                  </div>
                )}
              </div>
            ))}

            {/* Education Table */}
            <div className="cv-section-bar">
              <span className="cv-section-title">EDUCATION</span>
            </div>
            <div className="cv-edu-table">
              <div className="cv-edu-thead">
                <div>QUALIFICATION</div>
                <div>INSTITUTION &amp; LOCATION</div>
                <div>YEAR &amp; SCORE</div>
              </div>
              <div className="cv-edu-tbody-row">
                <div className="cv-edu-qual">{primaryEdu.degree}</div>
                <div className="cv-edu-inst">{primaryEdu.institution}</div>
                <div className="cv-edu-year">
                  {primaryEdu.period} ({primaryEdu.grade})
                </div>
              </div>
            </div>

            {/* Page 2 Footer */}
            <div className="cv-footer">
              <span>
                {personalInfo.fullName} — {personalInfo.role} •{' '}
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </span>
              <span>Page 2 of 2</span>
            </div>
          </div>
        </div>

        {/* Modal Bottom Footer Actions */}
        <div className="modal-footer resume-modal-footer">
          <div className="resume-footer-actions">
            <a
              href={personalInfo.resumeUrl}
              download="Narasimha_Reddy_Resume.pdf"
              className="btn btn-primary d-flex align-center justify-center gap-1"
              onClick={() => showToast && showToast('Downloading Narasimha Reddy Resume (PDF)...')}
            >
              <Download size={15} /> Download Resume (PDF)
            </a>
            <button
              className="btn btn-outline d-flex align-center justify-center gap-1"
              onClick={handlePrint}
            >
              <Printer size={15} /> Print / Save as PDF
            </button>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline d-flex align-center justify-center gap-1"
            >
              <ExternalLink size={14} /> Open in New Tab
            </a>
          </div>
          <button className="btn btn-secondary resume-footer-close" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
