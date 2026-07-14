import React from 'react'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <p className="section-label reveal">Expertise</p>
        <h2 className="section-title reveal">
          Technical <span>Skills</span>
        </h2>
        <p className="section-subtitle reveal">Technologies and tools I use to build products across the full stack.</p>

        <div className="skills-grid">
          <div className="glass-card skill-category-card reveal">
            <div className="skill-cat-header">
              <div className="skill-cat-icon icon-frontend">⚡</div>
              <span className="skill-cat-name">Frontend</span>
            </div>
            <div className="skill-item">
              <div className="skill-info">
                <span className="skill-name">HTML5 / CSS3</span>
                <span className="skill-pct">90%</span>
              </div>
              <div className="skill-bar-bg">
                <div className="skill-bar-fill fill-cyan" data-width="90" />
              </div>
            </div>
          </div>

          <div className="glass-card skill-category-card reveal reveal-delay-1">
            <div className="skill-cat-header">
              <div className="skill-cat-icon icon-backend">🛠</div>
              <span className="skill-cat-name">Backend & Databases</span>
            </div>
            <div className="skill-item">
              <div className="skill-info">
                <span className="skill-name">PHP</span>
                <span className="skill-pct">72%</span>
              </div>
              <div className="skill-bar-bg">
                <div className="skill-bar-fill fill-violet" data-width="72" />
              </div>
            </div>
          </div>

          <div className="glass-card skill-category-card reveal reveal-delay-2">
            <div className="skill-cat-header">
              <div className="skill-cat-icon icon-design">🎨</div>
              <span className="skill-cat-name">Design & Tools</span>
            </div>
            <div className="skill-item">
              <div className="skill-info">
                <span className="skill-name">Figma</span>
                <span className="skill-pct">82%</span>
              </div>
              <div className="skill-bar-bg">
                <div className="skill-bar-fill fill-pink" data-width="82" />
              </div>
            </div>
          </div>
        </div>

        {/* Keep marquee placeholder; full tech pills can be added later */}
        <div className="marquee-wrap reveal">
          <div className="marquee-track">
            <div className="tech-pill">React</div>
            <div className="tech-pill">Node.js</div>
            <div className="tech-pill">MySQL</div>
            <div className="tech-pill">Figma</div>
          </div>
        </div>
      </div>
    </section>
  )
}

