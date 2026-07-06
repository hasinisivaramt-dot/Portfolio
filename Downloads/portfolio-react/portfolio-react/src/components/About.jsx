import Icon from './Icon'
import Reveal from './Reveal'
import RippleButton from './RippleButton'
import FloatingShapes from './FloatingShapes'
import { aboutTraits, aboutParagraphs, infoItems, buildingItems } from '../data/content'

export default function About() {
  return (
    <section className="section" id="about">
      <FloatingShapes variant="about" />
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">About</span>
            <h2 className="section-title">Who I Am</h2>
            <p className="section-sub">A closer look at how I think, what I know, and what I'm building right now.</p>
          </div>
        </Reveal>

        <div className="grid-3">
          <Reveal as="div" className="card about-card" delay={0}>
            <div className="card-icon"><Icon name="lightbulb" size={26} /></div>
            <h3>About Me</h3>
            {aboutParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <ul className="trait-list">
              {aboutTraits.map((t) => (
                <li key={t.label}>
                  <Icon name={t.icon} size={16} className="trait-ico" />
                  {t.label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="div" className="card info-card" delay={100}>
            <div className="card-icon"><Icon name="badgeCheck" size={26} /></div>
            <h3>Information</h3>
            <ul className="info-list">
              {infoItems.map((item) => (
                <li key={item.label}>
                  <span><Icon name={item.icon} size={14} /> {item.label}</span>
                  <b>{item.value}</b>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="div" className="card building-card" delay={200}>
            <div className="card-icon"><Icon name="rocket" size={26} /></div>
            <h3>Currently Building</h3>
            <p>Deep in AI-agent systems and semantic ranking engines — plus polishing full-stack e-commerce builds for my portfolio.</p>
            <ul className="trait-list">
              {buildingItems.map((b) => (
                <li key={b}>
                  <Icon name="sparkles" size={16} className="trait-ico gold" />
                  {b}
                </li>
              ))}
            </ul>
            <RippleButton as="a" href="#projects" className="btn btn-outline btn-sm">
              See Current Work
              <Icon name="arrowRight" size={14} />
            </RippleButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
