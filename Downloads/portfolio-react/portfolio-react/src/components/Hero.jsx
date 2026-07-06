import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import RippleButton from './RippleButton'
import Reveal from './Reveal'
import StatsStrip from './StatsStrip'
import { roles, socials } from '../data/content'

function useTypewriter(words, typeSpeed = 60, deleteSpeed = 35, pause = 1500) {
  const [text, setText] = useState('')
  const wordIndex = useRef(0)
  const charIndex = useRef(0)
  const deleting = useRef(false)

  useEffect(() => {
    let timeout
    function tick() {
      const current = words[wordIndex.current]
      if (!deleting.current) {
        charIndex.current++
        setText(current.slice(0, charIndex.current))
        if (charIndex.current === current.length) {
          deleting.current = true
          timeout = setTimeout(tick, pause)
          return
        }
      } else {
        charIndex.current--
        setText(current.slice(0, charIndex.current))
        if (charIndex.current === 0) {
          deleting.current = false
          wordIndex.current = (wordIndex.current + 1) % words.length
        }
      }
      timeout = setTimeout(tick, deleting.current ? deleteSpeed : typeSpeed)
    }
    timeout = setTimeout(tick, typeSpeed)
    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return text
}

const floatIcons = [
  { icon: 'code', className: 'fi-1' },
  { icon: 'database', className: 'fi-2 gold' },
  { icon: 'brain', className: 'fi-3' },
  { icon: 'cloud', className: 'fi-4 gold' },
  { icon: 'cpu', className: 'fi-5' },
]

export default function Hero() {
  const rotatorText = useTypewriter(roles)

  return (
    <section className="hero" id="home">
      <div className="hero-bg-blob" aria-hidden="true" />
      <div className="hero-grid-lines" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-left">
          <Reveal className="badge-reveal">
            <span className="badge">
              <span className="badge-dot" />
              Hi, I'm
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="hero-title">
              <span className="line">Hasini</span>
              <span className="line grad-text">Sivaram</span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="hero-subtitle">
              <span className="rotator">{rotatorText}</span>
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="hero-desc">
              I build scalable full-stack applications powered by AI, modern web
              technologies, and intelligent databases — turning research-grade
              ideas into products that actually ship.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="hero-buttons">
              <RippleButton as="a" href="#projects" className="btn btn-primary btn-lg">
                <span>View My Work</span>
                <Icon name="arrowRight" size={16} />
              </RippleButton>
              <RippleButton as="a" href="#contact" className="btn btn-ghost btn-lg">
                Let's Connect
              </RippleButton>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="hero-socials">
              {socials.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="social-ico"
                >
                  <Icon name={s.key === 'mail' ? 'mail' : s.key === 'code' ? 'code' : s.key} size={18} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="hero-right">
          <Reveal className="orbit-reveal" delay={100}>
            <div className="orbit-wrap">
              <div className="orbit-ring ring-1" />
              <div className="orbit-ring ring-2" />
              <div className="orbit-glow" />

              <div className="avatar-card">
                <div className="avatar-inner">
                  <span className="avatar-initials">HS</span>
                </div>
                <div className="worldmap" />
              </div>

              {floatIcons.map((f) => (
                <div key={f.className} className={`float-icon ${f.className}`}>
                  <Icon name={f.icon} size={20} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <StatsStrip />

      <div className="scroll-cue" aria-hidden="true"><span /></div>
    </section>
  )
}
