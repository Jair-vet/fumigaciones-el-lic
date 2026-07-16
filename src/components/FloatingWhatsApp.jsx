import { BUSINESS } from '../data'
import { WhatsAppIcon } from './Icons'

export default function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={BUSINESS.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <WhatsAppIcon size={28} />
    </a>
  )
}
