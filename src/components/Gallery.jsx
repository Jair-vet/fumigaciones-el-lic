import { GALLERY } from '../data'

export default function Gallery() {
  return (
    <section className="section section-alt" id="galeria">
      <div className="container">
        <h2>Nuestro trabajo</h2>
        <p className="section-sub">Fumigaciones reales en hogares y negocios de la zona metropolitana.</p>
        <div className="gallery-grid">
          {GALLERY.map((photo) => (
            <figure className="gallery-item" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
