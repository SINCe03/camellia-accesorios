import { useEffect, useRef, useState } from 'react'
import { getStoneById } from '../../data/index.js'
import { formatPrice } from '../../utils/format.js'
import { copyText } from '../../utils/clipboard.js'
import FavoriteButton from '../FavoriteButton/FavoriteButton.jsx'
import { hasWhatsapp, instagramUrl, productMessage, whatsappLink } from '../../config/contact.js'
import styles from './ProductModal.module.css'

function ProductModal({ product, onClose }) {
  const dialogRef = useRef(null)
  const shown = product
  const [copy, setCopy] = useState({ id: null, text: '' })

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (product && !dialog.open) {
      dialog.showModal()
    } else if (!product && dialog.open) {
      dialog.close()
    }
    document.body.style.overflow = product ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [product])

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [onClose])

  const handleBackdrop = (e) => {
    if (e.target === dialogRef.current) dialogRef.current.close()
  }

  // Sin preventDefault ni await: el enlace se abre igual y el bloqueador de popups no interviene.
  const handleInstagram = () => {
    const { id, name } = shown
    copyText(productMessage(name)).then((ok) =>
      setCopy({
        id,
        text: ok
          ? 'Mensaje copiado, pegalo en el chat.'
          : `No pudimos copiar el mensaje. Contanos que te interesa: ${name}.`,
      }),
    )
  }

  // Al cerrar, el foco vuelve a la card y arrastra el scroll: hay que ir a la piedra después del evento close.
  const handleStone = (e, stoneId) => {
    e.preventDefault()
    const dialog = dialogRef.current
    dialog.addEventListener(
      'close',
      () => requestAnimationFrame(() => document.getElementById(`piedra-${stoneId}`)?.scrollIntoView()),
      { once: true },
    )
    dialog.close()
  }

  const stones = shown ? shown.stones.map(getStoneById).filter(Boolean) : []

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="modal-titulo"
      onClick={handleBackdrop}
    >
      {shown && (
        <div className={styles.content}>
          <button
            type="button"
            className={styles.close}
            onClick={() => dialogRef.current.close()}
            aria-label="Cerrar"
          >
            ×
          </button>
          <FavoriteButton product={shown} className={styles.fav} />
          <img
            src={shown.image}
            alt={`${shown.name}: ${shown.summary}`}
            className={styles.image}
            decoding="async"
          />
          <div className={styles.info}>
            <h3 id="modal-titulo" className={styles.title}>
              {shown.name}
            </h3>
            <p className={styles.price}>{formatPrice(shown.price)}</p>
            <p>{shown.description}</p>

            <div className={styles.actions}>
              <a
                className="btn"
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleInstagram}
              >
                Consultar por esta pieza
              </a>
              {hasWhatsapp && (
                <a
                  className="btn btn--whatsapp"
                  href={whatsappLink(productMessage(shown.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar por WhatsApp
                </a>
              )}
              <p className={styles.hint} role="status">
                {copy.id === shown.id
                  ? copy.text
                  : 'Se abre Instagram y te copiamos el mensaje: solo tenés que pegarlo en el chat.'}
              </p>
            </div>

            {stones.length > 0 && (
              <div className={styles.block}>
                <span className="eyebrow">Piedras</span>
                <ul className={styles.list}>
                  {stones.map((s) => (
                    <li key={s.id}>
                      <strong>{s.name}</strong> · {s.tagline}{' '}
                      <a
                        href={`#piedra-${s.id}`}
                        onClick={(e) => handleStone(e, s.id)}
                        className={styles.link}
                      >
                        Ver significado
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {shown.charm && (
              <p>
                <span className="eyebrow">Dije</span>
                {shown.charm}
              </p>
            )}

            {shown.materials.length > 0 && (
              <div className={styles.block}>
                <span className="eyebrow">Materiales</span>
                <ul className={styles.list}>
                  {shown.materials.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            )}

            {stones.length > 0 && (
              <p className={styles.note}>
                Escallas de piedra natural · mosquetón · tanza elástica
              </p>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

export default ProductModal
