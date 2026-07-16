import { BUSINESS } from '../data'
import { WhatsAppIcon, PhoneIcon, CockroachIcon, RatIcon, TermiteIcon, BuildingIcon } from './Icons'

const BULLETS = [
  { label: 'Cucarachas y hormigas', Icon: CockroachIcon },
  { label: 'Ratas y ratones', Icon: RatIcon },
  { label: 'Termitas y chinches', Icon: TermiteIcon },
  { label: 'Casas, oficinas y locales', Icon: BuildingIcon },
]

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-inner">
        <div className="hero-content">
        <p className="hero-kicker">{BUSINESS.tagline}</p>
        <h1>
          Control de plagas <span className="accent">rápido, seguro y efectivo</span>
        </h1>
        <p className="hero-sub">
          Servicio a domicilio en {BUSINESS.serviceArea}. Productos seguros para tu familia y mascotas, con personal
          capacitado y atención garantizada.
        </p>
        <div className="hero-actions">
          <a className="btn btn-whatsapp" href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            <span>Cotiza por WhatsApp</span>
          </a>
          <a className="btn btn-outline" href={BUSINESS.phoneHref}>
            <PhoneIcon />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </div>
        <ul className="hero-bullets">
          {BULLETS.map(({ label, Icon }) => (
            <li key={label}>
              <Icon />
              {label}
            </li>
          ))}
        </ul>
        </div>
        <div className="hero-logo">
          <img src="/logo.png" alt="Logo Fumigaciones El Lic." />
        </div>
      </div>
    </section>
  )
}
