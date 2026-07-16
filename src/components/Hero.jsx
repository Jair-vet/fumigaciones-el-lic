import { BUSINESS } from '../data'
import { WhatsAppIcon, PhoneIcon, CheckIcon } from './Icons'

const BULLETS = ['Cucarachas y hormigas', 'Ratas y ratones', 'Termitas y chinches', 'Casas, oficinas y locales']

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-inner">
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
          {BULLETS.map((item) => (
            <li key={item}>
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
