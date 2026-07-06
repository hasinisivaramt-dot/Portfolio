import { useEffect, useState } from 'react'
import Icon from './Icon'
import RippleButton from './RippleButton'
import { navItems } from '../data/content'

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean)

    function onScroll() {
      setScrolled(window.scrollY > 40)
      let current = 'home'
      sections.forEach((sec) => {
        const top = sec.offsetTop - 140
        if (window.scrollY >= top) current = sec.id
      })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#home" className="brand">
          <span className="brand-mark">HS</span>
          <span className="brand-name">Hasini Sivaram</span>
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${active === item.href.slice(1) ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <RippleButton
            as="a"
            href="#"
            className="btn btn-primary btn-sm"
            onClick={(e) => {
              e.preventDefault()
              alert('Add your resume PDF link here — replace the href in the Resume button with your hosted resume file.')
            }}
          >
            <span>Resume</span>
            <Icon name="arrowUpRight" size={14} />
          </RippleButton>

          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Icon name="moon" size={18} /> : <Icon name="sun" size={18} />}
          </button>

          <button className="nav-burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <Icon name="close" size={22} /> : <Icon name="menu" size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}
