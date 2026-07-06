import { useEffect, useState } from 'react'
import Icon from './Icon'
import Reveal from './Reveal'
import RippleButton from './RippleButton'
import useReveal from '../hooks/useReveal'
import { githubStats } from '../data/content'

function StatBlock({ value, suffix, label, start }) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (!start) return
    const duration = 1400
    const startTime = performance.now()
    let raf
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.floor(value * eased))
      if (progress < 1) raf = requestAnimationFrame(tick)
      else setDisplay(value)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, value])

  return (
    <div>
      <b>{display}{suffix}</b>
      <span>{label}</span>
    </div>
  )
}

export default function GithubSection() {
  const [ref, inView] = useReveal({ threshold: 0.4 })

  return (
    <section className="section" id="github">
      <div className="container">
        <div ref={ref} className={`github-card reveal ${inView ? 'in-view' : ''}`}>
          <div className="github-left">
            <span className="eyebrow"><Icon name="code" size={14} /> Open Source</span>
            <h2 className="section-title sm">GitHub Activity</h2>
            <p>Building in public — commits, contributions, and the occasional midnight refactor.</p>
            <div className="gh-stats">
              {githubStats.map((s) => (
                <StatBlock key={s.label} value={s.value} suffix={s.suffix} label={s.label} start={inView} />
              ))}
            </div>
            <RippleButton
              as="a"
              href="https://github.com/2410030193-gif"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              View Profile
              <Icon name="arrowRight" size={14} />
            </RippleButton>
          </div>

          <div className="github-right">
            <div className="gh-orbit">
              <Icon name="github" size={72} className="gh-mark" />
              <span className="gh-ring r1" />
              <span className="gh-ring r2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
