import useReveal from '../hooks/useReveal'
import Icon from './Icon'
import Reveal from './Reveal'
import { skillGroups, techRibbon } from '../data/content'

function SkillCard({ group, delay }) {
  const [ref, inView] = useReveal({ threshold: 0.3 })
  return (
    <div
      ref={ref}
      className={`card skill-card reveal ${inView ? 'in-view' : ''}`}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
    >
      <div className="skill-head">
        <span className="skill-ico"><Icon name={group.icon} size={20} /></span>
        <h4>{group.title}</h4>
      </div>
      {group.items.map((item) => (
        <div className="skill-bar-row" key={item.name}>
          <span>{item.name}</span>
          <div className="bar">
            <i style={{ '--w': `${item.level}%`, width: inView ? `${item.level}%` : '0%' }} />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Toolbox</span>
            <h2 className="section-title">Skills &amp; Tech Stack</h2>
            <p className="section-sub">The languages, frameworks, and tools I reach for when building something real.</p>
          </div>
        </Reveal>

        <div className="grid-3 skills-grid">
          {skillGroups.map((group, i) => (
            <SkillCard group={group} key={group.title} delay={(i % 3) * 100} />
          ))}
        </div>

        <Reveal>
          <div className="ribbon-wrap">
            <div className="ribbon">
              {[...techRibbon, ...techRibbon].map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
