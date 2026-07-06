import Icon from './Icon'
import RippleButton from './RippleButton'
import { navItems, socials } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-col footer-brand">
          <a href="#home" className="brand">
            <span className="brand-mark">HS</span>
            <span className="brand-name">Hasini Sivaram</span>
          </a>
          <p className="footer-tagline">Full Stack Developer &amp; AI Engineer building things that ship.</p>
          <span className="availability-pill">
            <Icon name="check" size={14} />
            Open to opportunities
          </span>
        </div>

        <div className="footer-col">
          <h5>Quick Links</h5>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}><a href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h5>Connect</h5>
          <div className="footer-socials">
            {socials.map((s) => (
              <a
                key={s.key}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="social-ico"
              >
                <Icon name={s.key === 'code' ? 'code' : s.key} size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} Hasini Sivaram. Designed &amp; Developed by Hasini Sivaram.</p>
        <RippleButton
          as="button"
          className="to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <Icon name="chevronUp" size={18} />
        </RippleButton>
      </div>
    </footer>
  )
}
