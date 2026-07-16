import { BUSINESS } from '../data'
import { ShieldLogo, WhatsAppIcon, PhoneIcon } from './Icons'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <ShieldLogo size={40} />
          <div>
            <p className="footer-name">{BUSINESS.name}</p>
            <p className="footer-slogan">{BUSINESS.slogan}</p>
          </div>
        </div>
        <div className="footer-contact">
          <a href={BUSINESS.phoneHref}>
            <PhoneIcon size={16} /> {BUSINESS.phoneDisplay}
          </a>
          <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={16} /> WhatsApp
          </a>
          <span>{BUSINESS.serviceArea}</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {BUSINESS.name} · Efectivo, seguro y confiable
        </p>
      </div>
    </footer>
  )
}
