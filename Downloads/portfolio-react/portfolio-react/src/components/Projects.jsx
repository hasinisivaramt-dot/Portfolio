import Icon from './Icon'
import Reveal from './Reveal'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Selected Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-sub">Six builds spanning NLP, geo-intelligence, and full-stack product design.</p>
          </div>
        </Reveal>

        <div className="project-grid">
          {projects.map((p, i) => (
            <Reveal as="div" className="card project-card" key={p.title} delay={(i % 3) * 100}>
              <div className={`project-thumb ${p.theme}`}>
                <span className="thumb-label">{p.title}</span>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
                <div className="project-links">
                  <a href={p.github} target="_blank" rel="noopener noreferrer">
                    <Icon name="github" size={14} /> Code
                  </a>
                  <a href={p.demo || '#'} className={p.demo ? '' : 'disabled'}>
                    <Icon name="externalLink" size={14} /> Live Demo
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
