import React from 'react';
import { GraduationCap, Award, BookOpen, MapPin, Calendar } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export function Education() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap size={24} className="text-accent" />;
      case 'BookOpen':
        return <BookOpen size={24} className="text-accent" />;
      case 'Award':
        return <Award size={24} className="text-accent" />;
      default:
        return <GraduationCap size={24} className="text-accent" />;
    }
  };

  return (
    <section id="education" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-eyebrow">ACADEMIC BACKGROUND</span>
          <h2 className="section-title">Education & Qualifications</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Strong analytical, mathematical, and engineering foundations supporting practical software development.
          </p>
        </div>

        <div className={`education-grid ${educationData.length === 1 ? 'education-grid--single' : ''}`}>
          {educationData.map((edu, idx) => (
            <div key={idx} className="edu-card animate-card">
              <div className="edu-card-top">
                <div className="edu-icon-circle">
                  {getIcon(edu.icon)}
                </div>
                <div className="edu-grade-badge">
                  <span className="grade-value">{edu.grade}</span>
                </div>
              </div>

              <h3 className="edu-degree">{edu.degree}</h3>
              <h4 className="edu-field">{edu.field}</h4>
              <p className="edu-institution">{edu.institution}</p>

              <div className="edu-meta-row">
                <div className="edu-meta-item">
                  <Calendar size={13} className="text-muted" />
                  <span>{edu.period}</span>
                </div>
                <div className="edu-meta-item">
                  <MapPin size={13} className="text-muted" />
                  <span>{edu.location}</span>
                </div>
              </div>

              <p className="edu-details">{edu.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
