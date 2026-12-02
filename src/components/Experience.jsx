import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, Terminal, ArrowRight } from 'lucide-react';
import { experienceData, dynamicExperience } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-eyebrow">CAREER PATH</span>
          <h2 className="section-title">Work Experience</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            {dynamicExperience.fullLabel} of hands-on frontend engineering in high-throughput telecom software systems (since March 20, 2024).
          </p>
        </div>

        <div className="experience-timeline">
          {experienceData.map((exp) => (
            <div key={exp.id} className="exp-card animate-card">
              {/* Card Header */}
              <div className="exp-card-header">
                <div className="exp-role-group">
                  <div className="exp-icon-box">
                    <Briefcase size={22} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <h4 className="exp-company">{exp.company}</h4>
                  </div>
                </div>

                <div className="exp-meta-group">
                  <span className="badge badge-accent">
                    <Calendar size={13} /> {exp.period}
                  </span>
                  <span className="badge badge-outline">
                    <MapPin size={13} /> {exp.location}
                  </span>
                  <span className="badge badge-primary">{exp.duration}</span>
                </div>
              </div>

              {/* Summary */}
              <p className="exp-summary">{exp.summary}</p>

              {/* Responsibilities & Achievements */}
              <div className="exp-achievements-title">Key Responsibilities & Impact:</div>
              <ul className="exp-achievements-list">
                {exp.highlights.map((item, idx) => (
                  <li key={idx} className="exp-achievement-item">
                    <CheckCircle size={18} className="text-accent flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tech stack tags */}
              <div className="exp-tech-section">
                <span className="exp-tech-label">Technologies Applied:</span>
                <div className="tags-container">
                  {exp.technologies.map((tech, idx) => (
                    <span key={idx} className="tag tag-accent">{tech}</span>
                  ))}
                </div>
              </div>

              {/* Enterprise Projects Shortcut Callout */}
              <div className="exp-projects-callout">
                <div className="callout-content">
                  <Terminal size={18} className="text-accent" />
                  <span>Shipped 4 production platforms for BSNL telecom operations including OTA Provisioning and SCM GUI.</span>
                </div>
                <a href="#projects" className="callout-link">
                  View Projects <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
