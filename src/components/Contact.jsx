import { BUSINESS } from '../data'
import { WhatsAppIcon, PhoneIcon, PinIcon, ClockIcon } from './Icons'

export default function Contact() {
  return (
    <section className="section" id="contacto">
      <div className="container">
        <h2>Contáctanos hoy mismo</h2>
        <p className="section-sub">Respondemos rápido por WhatsApp o llamada. Cotización sin compromiso.</p>
        <div className="contact-grid">
          <a
            className="contact-card contact-card-link"
            href={BUSINESS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-icon whatsapp">
              <WhatsAppIcon size={24} />
            </span>
            <h3>WhatsApp</h3>
            <p>{BUSINESS.phoneDisplay}</p>
            <span className="contact-cta">Enviar mensaje →</span>
          </a>
          <a className="contact-card contact-card-link" href={BUSINESS.phoneHref}>
            <span className="contact-icon phone">
              <PhoneIcon size={24} />
            </span>
            <h3>Teléfono</h3>
            <p>{BUSINESS.phoneDisplay}</p>
            <span className="contact-cta">Llamar ahora →</span>
          </a>
          <div className="contact-card">
            <span className="contact-icon pin">
              <PinIcon size={24} />
            </span>
            <h3>Zona de servicio</h3>
            <p>{BUSINESS.serviceArea}</p>
            <span className="contact-note">Atendemos en tu zona · Servicio a domicilio</span>
          </div>
          <div className="contact-card">
            <span className="contact-icon clock">
              <ClockIcon size={24} />
            </span>
            <h3>Horario</h3>
            <p>{BUSINESS.schedule}</p>
            <span className="contact-note">Urgencias: envíanos WhatsApp</span>
          </div>
        </div>
      </div>
    </section>
  )
}
