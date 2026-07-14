import React from 'react'

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-inner">
          <span className="footer-logo">BK.dev</span>
          <p className="footer-copy">
            © 2026 Brian Kipkorir. Made with <span>♥</span> in Eldoret, Kenya.
          </p>
          <div className="footer-socials">
            <a href="https://github.com" target="_blank" className="social-link" aria-label="GitHub">
              <span>GH</span>
            </a>
            <a href="https://linkedin.com" target="_blank" className="social-link" aria-label="LinkedIn">
              <span>IN</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

