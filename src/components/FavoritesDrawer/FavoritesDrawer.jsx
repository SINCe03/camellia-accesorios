import { useCallback, useEffect, useRef, useState } from 'react'
import { useFavorites } from '../../hooks/useFavorites.js'
import { consultaMessage, hasWhatsapp, instagramUrl, whatsappLink } from '../../config/contact.js'
import { copyText } from '../../utils/clipboard.js'
import Toast from '../Toast/Toast.jsx'
import styles from './FavoritesDrawer.module.css'

function FavoritesDrawer() {
  const { items, count, remove, clear, isOpen, closeDrawer } = useFavorites()
  const dialogRef = useRef(null)
  const openerRef = useRef(null)
  const [toast, setToast] = useState('')
  const hideToast = useCallback(() => setToast(''), [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined
    if (isOpen && !dialog.open) {
      openerRef.current = document.activeElement
      dialog.showModal()
      document.body.style.overflow = 'hidden'
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    const onClose = () => {
      setToast('')
      closeDrawer()
      const opener = openerRef.current
      openerRef.current = null
      if (opener && opener.isConnected) opener.focus()
    }
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [closeDrawer])

  const handleBackdrop = (e) => {
    if (e.target === dialogRef.current) dialogRef.current.close()
  }

  // Sin preventDefault ni await antes de navegar: el enlace se abre igual y el bloqueador de popups no interviene.
  const handleInstagram = () => {
    copyText(consultaMessage(items)).then((ok) =>
      setToast(ok ? 'Mensaje copiado, pegalo en el chat' : 'No pudimos copiar el mensaje'),
    )
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.drawer}
      aria-labelledby="drawer-titulo"
      onClick={handleBackdrop}
    >
      <div className={styles.panel}>
        <header className={styles.head}>
          <h2 id="drawer-titulo" className={styles.title}>
            Lista de consulta
          </h2>
          <button
            type="button"
            className={styles.close}
            onClick={() => dialogRef.current.close()}
            aria-label="Cerrar"
          >
            ×
          </button>
        </header>

        {count === 0 ? (
          <div className={styles.empty}>
            <p>Todavía no agregaste piezas. Tocá el corazón de las que te gusten y consultalas todas juntas.</p>
            <a href="#catalogo" className="btn" onClick={() => dialogRef.current.close()}>
              Ver el catálogo
            </a>
          </div>
        ) : (
          <>
            <ul className={styles.list}>
              {items.map((p) => (
                <li key={p.id} className={styles.item}>
                  <img
                    src={p.image}
                    alt=""
                    width="56"
                    height="70"
                    loading="lazy"
                    className={styles.thumb}
                  />
                  <span className={styles.name}>{p.name}</span>
                  <button
                    type="button"
                    className={styles.remove}
                    onClick={() => remove(p.id)}
                    aria-label={`Quitar ${p.name} de la lista`}
                  >
                    Quitar
                  </button>
                </li>
              ))}
            </ul>
            <div className={styles.actions}>
              <a
                className="btn"
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleInstagram}
              >
                Consultar por Instagram
              </a>
              {hasWhatsapp && (
                <a
                  className="btn btn--whatsapp"
                  href={whatsappLink(consultaMessage(items))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar por WhatsApp
                </a>
              )}
              <button type="button" className={styles.clear} onClick={clear}>
                Vaciar lista
              </button>
            </div>
          </>
        )}
        <Toast message={toast} onHide={hideToast} />
      </div>
    </dialog>
  )
}

export default FavoritesDrawer
