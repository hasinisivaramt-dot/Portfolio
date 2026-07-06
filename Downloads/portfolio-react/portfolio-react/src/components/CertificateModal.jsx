import { useEffect } from 'react'
import Icon from './Icon'

export default function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return
    function onKey(e) { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [cert, onClose])

  if (!cert) return null

  return (
    <div className="cert-modal-backdrop" onClick={onClose}>
      <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cert-modal-head" style={{ color: cert.accent }}>
          <span>{cert.title}</span>
          <button className="cert-close" onClick={onClose} aria-label="Close">
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className="cert-modal-body">
          <div className="cert-paper">
            <div className="cert-blob" style={{ background: cert.accent }} />
            <div className="cert-issuer" style={{ color: cert.accent }}>
              <Icon name="badgeCheck" size={20} />
              {cert.issuer}
            </div>
            <p className="cert-recipient">{cert.recipient}</p>
            <p className="cert-awarded">Awarded by</p>
            <p className="cert-issuer-name">{cert.issuer}</p>
            <p className="cert-as">as a</p>
            <h3 className="cert-title">{cert.title}</h3>

            <div className="cert-meta">
              <span>License: # {cert.license}</span>
              <span>Issue Date: {cert.date}</span>
            </div>

            <div className="cert-sign">
              <span className="cert-sign-name">{cert.signatoryName}</span>
              <span className="cert-sign-title">{cert.signatoryTitle}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
