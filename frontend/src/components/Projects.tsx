import React from 'react'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="section-label reveal">Portfolio</p>
        <h2 className="section-title reveal">
          Featured <span>Projects</span>
        </h2>
        <p className="section-subtitle reveal">A selection of real-world work — from healthcare systems to creative design.</p>

        <div className="projects-grid">
          <div className="project-card featured reveal">
            <div className="project-thumb">
              <div className="project-thumb-bg" />
              <span className="project-thumb-icon">🏥</span>
              <div className="project-thumb-label">
                <span className="tag">Featured</span>
              </div>
            </div>
            <div className="project-body">
              <h3 className="project-title">AMPATH Patient Management System</h3>
              <p className="project-desc">Patient registration, visit tracking and medical records management.</p>
              <div className="project-tags">
                <span className="tag">PHP</span>
                <span className="tag">MySQL</span>
                <span className="tag">JavaScript</span>
                <span className="tag">Bootstrap</span>
              </div>
              <div className="project-links">
                <a href="#" className="proj-link">
                  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                  Live Demo
                </a>
                <a href="#" className="proj-link">
                  <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <div className="project-card reveal reveal-delay-1">
            <div className="project-thumb">
              <div className="project-thumb-bg" style={{ background: 'var(--gradient-warm)', opacity: 0.04 }} />
              <span className="project-thumb-icon">🎨</span>
            </div>
            <div className="project-body">
              <h3 className="project-title">BKipkorir Brand Identity</h3>
              <p className="project-desc">Logo system, colour palette, typography, and marketing materials.</p>
              <div className="project-tags">
                <span className="tag" style={{ color: 'var(--accent-pink)', borderColor: 'rgba(244, 114, 182, 0.2)', background: 'rgba(244, 114, 182, 0.06)' }}>
                  Figma
                </span>
              </div>
              <div className="project-links">
                <a href="#" className="proj-link">
                  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                  View Design
                </a>
              </div>
            </div>
          </div>

          <div className="project-card reveal reveal-delay-1">
            <div className="project-thumb">
              <div
                className="project-thumb-bg"
                style={{ background: 'linear-gradient(135deg, #34d399, #06b6d4)', opacity: 0.04 }}
              />
              <span className="project-thumb-icon">🌐</span>
            </div>
            <div className="project-body">
              <h3 className="project-title">School Management System</h3>
              <p className="project-desc">Student records, fee tracking, class scheduling and teacher management.</p>
              <div className="project-tags">
                <span className="tag" style={{ color: 'var(--accent-green)', borderColor: 'rgba(52, 211, 153, 0.2)', background: 'rgba(52, 211, 153, 0.06)' }}>
                  PHP
                </span>
              </div>
              <div className="project-links">
                <a href="#" className="proj-link">
                  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

