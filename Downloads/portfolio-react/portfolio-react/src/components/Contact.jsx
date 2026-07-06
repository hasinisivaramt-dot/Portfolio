import Icon from './Icon'
import Reveal from './Reveal'
import RippleButton from './RippleButton'
import FloatingShapes from './FloatingShapes'
import { contactRows } from '../data/content'

export default function Contact() {
  return (
    <section className="section section-alt" id="contact">
      <div className="container">
        <Reveal>
          <div className="contact-card">
            <FloatingShapes variant="contact" />
            <div className="contact-left">
              <span className="eyebrow light">Get In Touch</span>
              <h2 className="section-title light">Let's Build Something Amazing</h2>
              <p className="light-sub">
                Open to internships, collaborations, and freelance projects. If
                you're building something meaningful with AI or the web, I'd
                love to be part of it.
              </p>
              <RippleButton as="a" href="mailto:hasinisivaram.t@gmail.com" className="btn btn-gold btn-lg">
                Say Hello
                <Icon name="arrowRight" size={16} />
              </RippleButton>
            </div>

            <div className="contact-right">
              {contactRows.map((row) => {
                const Tag = row.href ? 'a' : 'div'
                const tagProps = row.href
                  ? { href: row.href, target: row.href.startsWith('http') ? '_blank' : undefined, rel: 'noopener noreferrer' }
                  : {}
                return (
                  <Tag key={row.label} className="contact-row" {...tagProps}>
                    <span className="c-ico"><Icon name={row.icon} size={18} /></span>
                    <div>
                      <span>{row.label}</span>
                      <b>{row.value}</b>
                    </div>
                  </Tag>
                )
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
