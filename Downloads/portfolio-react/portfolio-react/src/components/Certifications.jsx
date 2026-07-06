import { useState } from 'react'
import Icon from './Icon'
import Reveal from './Reveal'
import CertificateModal from './CertificateModal'
import { certifications } from '../data/content'

export default function Certifications() {
  const [active, setActive] = useState(null)

  return (
    <section className="section section-alt" id="certifications">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">Credentials</span>
            <h2 className="section-title">Certifications &amp; Achievements</h2>
            <p className="section-sub">Click any credential to view the certificate.</p>
          </div>
        </Reveal>

        <div className="cert-grid">
          {certifications.map((cert, i) => (
            <Reveal
              as="button"
              key={cert.title}
              className="cert-card"
              delay={(i % 4) * 80}
              onClick={() => setActive(cert)}
            >
              <div className="cert-card-ico" style={{ background: `${cert.accent}1a`, color: cert.accent }}>
                <Icon name="badgeCheck" size={22} />
              </div>
              <h4>{cert.title}</h4>
              <span>{cert.issuer}</span>
            </Reveal>
          ))}
        </div>
      </div>

      <CertificateModal cert={active} onClose={() => setActive(null)} />
    </section>
  )
}
