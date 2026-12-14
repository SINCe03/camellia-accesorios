import { hasWhatsapp, instagramUrl, whatsappLink } from '../../config/contact.js'
import styles from './Contact.module.css'

function Contact() {
  return (
    <section id="contacto" className={`section ${styles.contact}`} aria-labelledby="titulo-contacto">
      <div className={`container ${styles.inner}`}>
        <span className="eyebrow">Contacto</span>
        <h2 id="titulo-contacto" className="section-title">
          ¿Te gustó algo? Escribinos y armamos tu pedido
        </h2>
        <p className={styles.text}>
          Consultanos por precios, colores o combinaciones. También podés pedir
          tu accesorio a medida con las piedras que más te gusten.
        </p>
        <p className={styles.text}>
          Somos un emprendimiento pequeño de Campo Quijano, Salta. Tomamos los
          pedidos por mensaje directo (MD) en Instagram, entregamos en persona
          y podés pagar en efectivo o por transferencia.
        </p>
        <div className={styles.actions}>
          <a
            className="btn"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Encargos por MD en Instagram
          </a>
          {hasWhatsapp && (
            <a
              className="btn btn--whatsapp"
              href={whatsappLink('Hola! Quiero hacer una consulta sobre sus accesorios.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Escribinos por WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
