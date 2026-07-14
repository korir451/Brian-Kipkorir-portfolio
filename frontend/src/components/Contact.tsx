import React, { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const payload = { name, email, subject, message }
      const res = await fetch('http://localhost:3000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <p className="section-label reveal" style={{ justifyContent: 'center', textAlign: 'center' }}>
          Get In Touch
        </p>
        <h2 className="section-title reveal" style={{ textAlign: 'center' }}>
          Let's <span>Work Together</span>
        </h2>
        <p
          className="section-subtitle reveal"
          style={{ textAlign: 'center', margin: '0 auto 56px' }}
        >
          Have a project in mind or want to collaborate? I'd love to hear from you.
        </p>

        <div className="contact-grid">
          <div className="glass-card contact-info-card reveal">
            <h3 className="contact-info-title">Say Hello 👋</h3>
            <p className="contact-info-sub">
              I'm currently open to internship extensions, freelance projects, and full-time
              opportunities.
            </p>

            <div className="contact-detail">
              <div className="contact-detail-icon">📧</div>
              <div>
                <span className="contact-detail-label">Email</span>
                <span className="contact-detail-value">brian@bkipkorir.dev</span>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">📍</div>
              <div>
                <span className="contact-detail-label">Location</span>
                <span className="contact-detail-value">Eldoret, Kenya 🇰🇪</span>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">💼</div>
              <div>
                <span className="contact-detail-label">Currently At</span>
                <span className="contact-detail-value">AMPATH ICT Department</span>
              </div>
            </div>

            <div className="contact-social-row">
              <a href="https://github.com" target="_blank" className="social-link" aria-label="GitHub">
                <span>GH</span>
              </a>
              <a href="https://linkedin.com" target="_blank" className="social-link" aria-label="LinkedIn">
                <span>IN</span>
              </a>
            </div>
          </div>

          <div className="glass-card contact-form-card reveal reveal-delay-2">
            <form id="contactForm" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    Your Name
                  </label>
                  <input
                    className="form-input"
                    id="name"
                    type="text"
                    placeholder="e.g. John Kamau"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    className="form-input"
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">
                  Subject
                </label>
                <input
                  className="form-input"
                  id="subject"
                  type="text"
                  placeholder="Project inquiry / Collaboration / Hello"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">
                  Message
                </label>
                <textarea
                  className="form-textarea"
                  id="message"
                  placeholder="Tell me about your project or what you have in mind..."
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                id="submitBtn"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              <div
                id="form-success"
                style={{
                  display: status === 'success' ? 'block' : 'none',
                  marginTop: 16,
                  textAlign: 'center',
                  color: 'var(--accent-green)',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                ✓ Message sent! I'll get back to you soon.
              </div>

              {status === 'error' && (
                <div style={{ marginTop: 16, textAlign: 'center', color: 'var(--accent-pink)' }}>
                  Failed to send message. Please try again.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

