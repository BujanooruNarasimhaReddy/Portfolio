import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Flatten all skills with category info
  const allSkills = skillCategories.flatMap(cat => 
    cat.skills.map(skill => ({ ...skill, categoryId: cat.id, categoryTitle: cat.title }))
  );

  const filteredSkills = allSkills.filter(skill => {
    const matchesTab = activeTab === 'all' || skill.categoryId === activeTab;
    const matchesSearch = searchTerm.trim() === '' || 
      skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      skill.detail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      skill.tag.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section id="skills" className="section-padding bg-subtle">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-eyebrow">TECHNICAL CAPABILITIES</span>
          <h2 className="section-title">Skills & Tech Stack</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Comprehensive skill set spanning modern frontend engineering, Java fundamentals, and telecom enterprise tools.
          </p>
        </div>

        {/* Tab Filters and Search Bar */}
        <div className="skills-toolbar">
          <div className="skills-tabs">
            <button 
              className={`skills-tab-btn ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Skills ({allSkills.length})
            </button>
            <button 
              className={`skills-tab-btn ${activeTab === 'frontend' ? 'active' : ''}`}
              onClick={() => setActiveTab('frontend')}
            >
              Frontend
            </button>
            <button 
              className={`skills-tab-btn ${activeTab === 'backend' ? 'active' : ''}`}
              onClick={() => setActiveTab('backend')}
            >
              Backend & Java
            </button>
            <button 
              className={`skills-tab-btn ${activeTab === 'tools' ? 'active' : ''}`}
              onClick={() => setActiveTab('tools')}
            >
              Tools & Telecom
            </button>
          </div>

          <div className="skills-search-wrapper">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search skills (e.g. React, Java, REST)..."
              className="skills-search-input"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="search-clear-btn"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill, idx) => (
            <div key={idx} className="skill-card animate-card">
              <div className="skill-card-top">
                <div>
                  <h4 className="skill-name">{skill.name}</h4>
                  <span className="skill-category-tag">{skill.categoryTitle}</span>
                </div>
                <span className={`badge ${skill.tag === 'Primary' ? 'badge-primary' : 'badge-outline'}`}>
                  {skill.tag}
                </span>
              </div>

              <p className="skill-detail">{skill.detail}</p>

              <div className="skill-progress-section">
                <div className="progress-labels">
                  <span className="progress-label-text">Proficiency</span>
                  <span className="progress-percent font-mono">{skill.level}%</span>
                </div>
                <div className="progress-bar-track">
                  <div 
                    className="progress-bar-fill" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-5 text-muted">
            <p>No skills match your search query "{searchTerm}". Try clearing your search.</p>
          </div>
        )}

        {/* Quick Highlights Tech Cloud */}
        <div className="tech-cloud-box">
          <div className="tech-cloud-title">
            <Sparkles size={16} className="text-accent" />
            <span>Core Ecosystem & Keyword Highlights</span>
          </div>
          <div className="tech-cloud-pills">
            <span className="tech-pill highlight">React.js</span>
            <span className="tech-pill highlight">JavaScript (ES6+)</span>
            <span className="tech-pill">HTML5</span>
            <span className="tech-pill">CSS3 / Responsive UI</span>
            <span className="tech-pill">Bootstrap</span>
            <span className="tech-pill">Angular.js</span>
            <span className="tech-pill highlight">RESTful APIs</span>
            <span className="tech-pill">Core Java (OOPS, Collections)</span>
            <span className="tech-pill">Advanced Java (JDBC, Servlets, JSP)</span>
            <span className="tech-pill">Spring Boot</span>
            <span className="tech-pill">Spring STS</span>
            <span className="tech-pill">Node.js</span>
            <span className="tech-pill">Git / VS Code / Vite</span>
            <span className="tech-pill highlight">JWT &amp; RBAC Security</span>
            <span className="tech-pill">jsPDF &amp; SheetJS (XLSX)</span>
            <span className="tech-pill highlight">Telecom OTA &amp; USIM Protocols</span>
            <span className="tech-pill">Docker &amp; Nginx</span>
          </div>
        </div>
      </div>
    </section>
  );
}
