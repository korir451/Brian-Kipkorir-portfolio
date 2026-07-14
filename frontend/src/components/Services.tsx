import React from 'react'

export default function Services() {
  const services = [
    { iconClass: 'service-icon-1', title: 'Web Design & Development', desc: 'Responsive, modern websites and web apps built with clean HTML, CSS, and JavaScript.' },
    { iconClass: 'service-icon-2', title: 'Full Stack Development', desc: 'End-to-end development with PHP/Node.js backends, MySQL databases, and React frontends.' },
    { iconClass: 'service-icon-3', title: 'Graphic Design', desc: 'Logos, brand identities, posters, and marketing materials crafted in Figma, Photoshop, and CorelDRAW.' },
  ]

  return (
    <section id="services" className="section">
      <div className="container">
        <p className="section-label reveal">What I Offer</p>
        <h2 className="section-title reveal">
          My <span>Services</span>
        </h2>
        <p className="section-subtitle reveal">End-to-end solutions across web development, design, and IT — built to deliver results.</p>

        <div className="services-grid">
          {services.map((s) => (
            <div key={s.title} className="glass-card service-card reveal">
              <div className="service-icon-wrap">
                <span className={s.iconClass}>{/* keep simple */}🔧</span>
              </div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

