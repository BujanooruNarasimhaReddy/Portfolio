import React, { useState } from 'react';
import { Play, CheckCircle, Sparkles } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export function Projects({ onSelectProject }) {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'telecom-ota', label: 'Telecom & OTA' },
    { id: 'provisioning', label: 'VAS Provisioning' },
    { id: 'customer-portal', label: 'Franchise Portals' },
    { id: 'fintech-admin', label: 'Admin & Commissions' }
  ];

  const filteredProjects = projectsData.filter(proj => {
    if (filter === 'all') return true;
    return proj.category === filter;
  });

  return (
    <section id="projects" className="section-padding bg-subtle">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-eyebrow">PORTFOLIO HIGHLIGHTS</span>
          <h2 className="section-title">Telecom & Enterprise Projects</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Engineered for high-volume telecommunication workflows, robust security, and seamless user experiences.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="projects-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${filter === cat.id ? 'active' : ''}`}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card animate-card">
              {/* Card Banner Header */}
              <div className="project-card-banner" style={{ background: project.bannerColor }}>
                <span className="project-category-tag">{project.categoryLabel}</span>
                <span className="project-period-tag">{project.period}</span>
              </div>

              {/* Card Content */}
              <div className="project-card-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-short-desc">{project.shortDesc}</p>

                {/* Highlights List */}
                <div className="project-deliverables-box">
                  <div className="deliverables-title">Architectural Highlights:</div>
                  <ul className="project-feature-list">
                    {project.deliverables.slice(0, 2).map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle size={14} className="text-accent flex-shrink-0 mt-1" />
                        <span className="line-clamp-2">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Tags */}
                <div className="tags-container mb-4">
                  {project.tags.slice(0, 4).map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="tag text-muted">+{project.tags.length - 4} more</span>
                  )}
                </div>

                {/* Card Actions */}
                <div className="project-card-actions">
                  <button 
                    onClick={() => onSelectProject(project)} 
                    className="btn btn-primary w-100 d-flex align-center justify-center gap-2"
                  >
                    <Play size={16} fill="currentColor" /> Try Interactive Demo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Callout Notice */}
        <div className="demo-notice-banner">
          <div className="d-flex align-center gap-2">
            <Sparkles size={20} className="text-accent" />
            <div>
              <strong>Interactive Simulations Available:</strong> Click on <em>"Try Interactive Demo"</em> on any project card above to test real simulated features: BSNL CYMN search engine, OTP verification countdown, Two-Tier approvals, and blockchain CSV exports!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
