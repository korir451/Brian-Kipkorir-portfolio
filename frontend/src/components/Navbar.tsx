import React, { useEffect, useMemo, useState } from 'react'

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const current = useMemo(() => {
    return ''
  }, [])

  useEffect(() => {
    const navbar = document.getElementById('navbar')
    if (!navbar) return

    const onScroll = () => {
      if (window.scrollY > 40) navbar.classList.add('scrolled')
      else navbar.classList.remove('scrolled')

      const btt = document.getElementById('back-to-top')
      if (btt) btt.classList.toggle('visible', window.scrollY > 400)

      const sections = document.querySelectorAll<HTMLElement>('section[id]')
      const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-links a')

      let active = ''
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 100) active = section.id
      })

      navLinks.forEach((link) => {
        link.classList.remove('active')
        const href = link.getAttribute('href')
        if (href === `#${active}`) link.classList.add('active')
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const revealEls = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    revealEls.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const skillBars = document.querySelectorAll<HTMLElement>('.skill-bar-fill')
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const w = entry.target.getAttribute('data-width')
            if (w) (entry.target as HTMLElement).style.width = w + '%'
            skillObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.3 },
    )

    skillBars.forEach((bar) => skillObserver.observe(bar))
    return () => skillObserver.disconnect()
  }, [])

  const toggle = () => {
    const hamburger = document.getElementById('hamburger')
    const mobileNav = document.getElementById('mobile-nav')
    if (!hamburger || !mobileNav) return

    setOpen((prev) => {
      const next = !prev
      hamburger.classList.toggle('open', next)
      mobileNav.classList.toggle('open', next)
      return next
    })
  }

  return (
    <>
      <nav id="navbar">
        <div className="container">
          <div className="nav-inner">
            <a href="#hero" className="nav-logo">
              BK<span>.dev</span>
            </a>

            <ul className="nav-links">
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href="#contact" className="nav-cta">
                  Hire Me
                </a>
              </li>
            </ul>

            <button
              className="hamburger"
              id="hamburger"
              aria-label="Toggle menu"
              onClick={toggle}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <div className="mobile-nav" id="mobile-nav">
        <a href="#about" onClick={() => setOpen(false)}>
          About
        </a>
        <a href="#skills" onClick={() => setOpen(false)}>
          Skills
        </a>
        <a href="#projects" onClick={() => setOpen(false)}>
          Projects
        </a>
        <a href="#services" onClick={() => setOpen(false)}>
          Services
        </a>
        <a href="#experience" onClick={() => setOpen(false)}>
          Experience
        </a>
        <a href="#contact" onClick={() => setOpen(false)}>
          Contact
        </a>
      </div>
    </>
  )
}

