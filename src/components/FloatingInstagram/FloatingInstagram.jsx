import { instagramUrl } from '../../config/contact.js'
import styles from './FloatingInstagram.module.css'

function FloatingInstagram() {
  return (
    <a
      className={styles.fab}
      href={instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por Instagram (se abre en otra pestaña)"
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    </a>
  )
}

export default FloatingInstagram
