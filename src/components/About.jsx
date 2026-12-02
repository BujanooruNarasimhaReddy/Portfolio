import React from 'react';
import { 
  Shield, Layers, Zap, Cpu, Download, ArrowUpRight, FileText 
} from 'lucide-react';
import { personalInfo, dynamicExperience } from '../data/portfolioData';

export function About({ onOpenResume }) {
  const pillars = [
    {
      icon: <Layers size={24} className="text-accent" />,
      title: "Modular Component Architecture",
      desc: "Translating wireframes and UI designs into scalable, self-contained, and highly reusable React components with clean state management."
    },
    {
      icon: <Zap size={24} className="text-accent" />,
      title: "High-Throughput API Integration",
      desc: "Connecting React applications with complex RESTful APIs, handling error states, real-time OTP countdowns, and async streams smoothly."
    },
    {
      icon: <Shield size={24} className="text-accent" />,
      title: "Enterprise Security & RBAC",
      desc: "Implementing multi-tier role authorization (BSNL Admin, TestMode Admin, Franchise Role 6) and secure authentication workflows."
    },
    {
      icon: <Cpu size={24} className="text-accent" />,
      title: "Telecom Scale & High Availability",
      desc: "Engineered web platforms for Over-The-Air firmware management, dynamic SIM allocation, and blockchain commission accounting for BSNL."
    }
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-eyebrow">PROFESSIONAL PROFILE</span>
          <h2 className="section-title">About {personalInfo.fullName}</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Frontend developer dedicated to crafting intuitive, resilient, and enterprise-ready web applications.
          </p>
        </div>

        <div className="about-grid">
          {/* Left Column: Story & Details */}
          <div className="about-bio-card">
            <h3 className="about-card-title">
              Crafting User-Centric Web Applications with <span className="gradient-text">React.js</span>
            </h3>

            <p className="about-text">
              I am a dedicated Frontend Developer with <strong>{dynamicExperience.fullLabel} of experience</strong>{' '}
              (started March 20, 2024) at <strong>{personalInfo.company}</strong> (Hyderabad), where I focus on
              architecting and delivering mission-critical enterprise web applications for major telecom providers such as BSNL.
            </p>

            <p className="about-text">
              My engineering approach bridges the gap between intricate UI/UX design wireframes and robust production code. 
              Whether it is architecting real-time NOC dashboards across 45+ routed views, building multi-criteria telecom 
              number search engines with HTML5 Canvas CAPTCHA, or designing 3-stage approval pipelines with client-side 
              Excel (SheetJS) &amp; PDF (jsPDF) exports, I take pride in writing clean, modular JavaScript (ES6+) and React code.
            </p>

            <p className="about-text">
              Beyond frontend, I bring solid foundational capabilities in <strong>Core &amp; Advanced Java (OOPs, JDBC, Servlets, JSP), 
              Spring Boot, Spring STS</strong>, and <strong>Node.js</strong>, facilitating seamless collaboration with backend teams 
              and containerized Docker/Nginx/Kubernetes deployments.
            </p>

            {/* Quick Specs Grid */}
            <div className="about-specs-grid">
              <div className="spec-item">
                <span className="spec-label">Experience (Since 20/03/2024):</span>
                <span className="spec-value">{dynamicExperience.fullLabel}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Current Role:</span>
                <span className="spec-value">Frontend Developer</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Current Company:</span>
                <span className="spec-value">{personalInfo.company}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Location:</span>
                <span className="spec-value">{personalInfo.location}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Email:</span>
                <span className="spec-value">{personalInfo.email}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Phone:</span>
                <span className="spec-value">{personalInfo.phone}</span>
              </div>
            </div>

            <div className="about-actions">
              <a 
                href="/Narasimha_Reddy_Resume.pdf" 
                download="Narasimha_Reddy_Resume.pdf" 
                className="btn btn-primary d-flex align-center gap-2"
              >
                <Download size={16} /> Download CV (PDF)
              </a>
              <button onClick={onOpenResume} className="btn btn-outline d-flex align-center gap-2">
                <FileText size={16} /> View Online
              </button>
              <a href="#contact" className="btn btn-outline">
                Discuss Opportunities <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Right Column: Architectural Pillars */}
          <div className="about-pillars-column">
            <h4 className="pillars-title">Core Engineering Capabilities</h4>
            <div className="pillars-grid">
              {pillars.map((pillar, idx) => (
                <div key={idx} className="pillar-card">
                  <div className="pillar-icon-box">{pillar.icon}</div>
                  <div>
                    <h5 className="pillar-heading">{pillar.title}</h5>
                    <p className="pillar-desc">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
