import { hasWhatsapp, instagramUrl, whatsappLink } from '../../config/contact.js'
import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <img
          src="/images/brand/logo.jpg"
          alt="Logo de CAMELLIA accesorios"
          width="56"
          height="56"
          loading="lazy"
          className={styles.logo}
        />
        <p className={styles.brand}>CAMELLIA accesorios · Hecho a mano</p>
        <p className={styles.motto}>Donde el arte y la esencia natural se encuentran.</p>
        <p className={styles.place}>Campo Quijano, Salta</p>
        <div className={styles.actions}>
          {hasWhatsapp && (
            <a className="btn btn--whatsapp" href={whatsappLink('Hola! Quiero hacer una consulta.')} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          )}
          <a className="btn" href={instagramUrl} target="_blank" rel="noopener noreferrer">
            Encargos por MD
          </a>
        </div>
        <nav aria-label="Pie de página">
          <ul className={styles.links}>
            <li><a href="#catalogo">Catálogo</a></li>
            <li><a href="#quiz">Tu piedra</a></li>
            <li><a href="#piedras">Piedras</a></li>
            <li><a href="#faq">Cuidados</a></li>
            <li><a href="#contacto">Contacto</a></li>
            <li>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
          </ul>
        </nav>
        <p className={styles.copy}>© {YEAR} CAMELLIA accesorios</p>
      </div>
    </footer>
  )
}

export default Footer
