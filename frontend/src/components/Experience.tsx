import React from 'react'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <p className="section-label reveal">Background</p>
        <h2 className="section-title reveal">
          Experience & <span>Education</span>
        </h2>
        <p className="section-subtitle reveal">My professional journey and academic foundation.</p>

        <div className="experience-layout">
          <div className="reveal">
            <p className="exp-column-title">💼 Work Experience</p>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="glass-card timeline-card">
                  <p className="timeline-date">Jan 2026 – Apr 2026</p>
                  <h3 className="timeline-role">ICT Intern</h3>
                  <p className="timeline-org">AMPATH — Eldoret, Kenya</p>
                  <ul className="timeline-points">
                    <li>Developed a Patient Management System using PHP, MySQL, and JavaScript</li>
                    <li>Designed database schemas (ERD) for patient registration and visit tracking</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal reveal-delay-2">
            <p className="exp-column-title">🎓 Education</p>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot violet" />
                <div className="glass-card timeline-card">
                  <p className="timeline-date" style={{ color: 'var(--accent-violet)' }}>2023 – 2026</p>
                  <h3 className="timeline-role">Diploma in Computer Science</h3>
                  <p className="timeline-org">Eldoret National Polytechnic</p>
                  <ul className="timeline-points">
                    <li>Core modules: Programming, Databases, Networking, Systems Analysis</li>
                    <li>Focused projects in web development and UI design</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

