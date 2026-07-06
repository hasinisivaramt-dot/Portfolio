import { useEffect, useState } from 'react'
import useReveal from '../hooks/useReveal'
import Icon from './Icon'
import { stats } from '../data/content'

function Counter({ value, decimals = 0, suffix = '', start }) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!start) return
    const duration = 1600
    const startTime = performance.now()
    let raf
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(value * eased)
      if (progress < 1) raf = requestAnimationFrame(tick)
      else setDisplay(value)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, value])

  return (
    <span className="stat-number">
      <span className="count">
        {decimals > 0 ? display.toFixed(decimals) : Math.floor(display)}
      </span>
      {suffix}
    </span>
  )
}

export default function StatsStrip() {
  const [ref, inView] = useReveal({ threshold: 0.4 })

  return (
    <div className="container">
      <div ref={ref} className={`stats-card reveal ${inView ? 'in-view' : ''}`}>
        {stats.map((s) => (
          <div className="stat" key={s.key}>
            <div className="stat-icon"><Icon name={s.icon} size={22} /></div>
            <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} start={inView} />
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
