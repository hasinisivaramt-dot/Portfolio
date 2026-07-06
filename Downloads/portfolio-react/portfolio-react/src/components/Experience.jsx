import Icon from './Icon'
import Reveal from './Reveal'
import FloatingShapes from './FloatingShapes'
import { internships, hackathons } from '../data/content'

function TimelineColumn({ title, icon, items, delay }) {
  return (
    <Reveal delay={delay}>
      <h3 className="col-title"><Icon name={icon} size={20} /> {title}</h3>
      <div className="timeline">
        {items.map((item) => (
          <div className="tl-item" key={item.title}>
            <div className="tl-dot" />
            <div className="tl-content">
              <span className="tl-date">{item.date}</span>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <div className="tags sm">
                {item.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

export default function Experience() {
  return (
    <section className="section" id="experience">
      <FloatingShapes variant="experience" />
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Journey</span>
            <h2 className="section-title">Internships and Hackathon Experience</h2>
            <p className="section-sub">Hands-on work in industry teams, and rapid builds under hackathon pressure.</p>
          </div>
        </Reveal>

        <div className="split-grid">
          <TimelineColumn title="Internships" icon="building" items={internships} delay={0} />
          <TimelineColumn title="Hackathons" icon="trophy" items={hackathons} delay={120} />
        </div>
      </div>
    </section>
  )
}
