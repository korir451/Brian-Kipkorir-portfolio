import React from 'react'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <div className="about-img-wrap reveal">
            <div className="about-img-frame">
              <span className="about-initials-bg">BK</span>
              <span className="about-initials">BK</span>
            </div>
            <div className="about-stats-card glass-card" style={{ transform: 'none' }}>
              <div className="stat-item">
                <span className="stat-num">3+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">8+</span>
                <span className="stat-label">Skills</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">1</span>
                <span className="stat-label">Internship</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">2026</span>
                <span className="stat-label">Graduated</span>
              </div>
            </div>
          </div>

          <div className="about-content reveal reveal-delay-2">
            <p className="section-label">Who I Am</p>
            <h2 className="section-title">
              Crafting Digital <span>Experiences</span>
            </h2>

            <p className="about-bio">
              I'm <strong>Brian Kipkorir</strong>, a Diploma in Computer Science graduate from{' '}
              <strong>Eldoret National Polytechnic</strong>, currently interning at{' '}
              <strong>AMPATH's ICT Department</strong> in Eldoret, Kenya.
            </p>
            <p className="about-bio">
              I build robust web applications and design intuitive interfaces — from patient
              management systems to creative brand identities. My work sits at the intersection
              of clean code and thoughtful design.
            </p>

            <div className="about-facts">
              <div className="fact-item">
                <span className="fact-icon">📍</span>
                <div>
                  <span className="fact-label">Location</span>
                  <span className="fact-value">Eldoret, Kenya</span>
                </div>
              </div>
              <div className="fact-item">
                <span className="fact-icon">🏫</span>
                <div>
                  <span className="fact-label">Institution</span>
                  <span className="fact-value">Eldoret National Poly</span>
                </div>
              </div>
              <div className="fact-item">
                <span className="fact-icon">💼</span>
                <div>
                  <span className="fact-label">Currently At</span>
                  <span className="fact-value">AMPATH ICT Dept</span>
                </div>
              </div>
              <div className="fact-item">
                <span className="fact-icon">🚀</span>
                <div>
                  <span className="fact-label">Venture</span>
                  <span className="fact-value">BKipkorir.dev</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href="#contact" className="btn btn-primary">
                Get In Touch
              </a>
              <a href="#projects" className="btn btn-outline">
                See My Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

