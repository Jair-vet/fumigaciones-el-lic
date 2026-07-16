import { BUSINESS } from '../data'
import { ShieldLogo, WhatsAppIcon } from './Icons'

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#inicio" className="brand">
          <ShieldLogo size={34} />
          <span className="brand-name">
            Fumigaciones <strong>El Lic.</strong>
          </span>
        </a>
        <nav className="nav" aria-label="Navegación principal">
          <a href="#contacto">Contacto</a>
          <a href="#galeria">Galería</a>
        </nav>
        <a className="btn btn-whatsapp btn-sm" href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={18} />
          <span>WhatsApp</span>
        </a>
      </div>
    </header>
  )
}
