import { useEffect } from 'react'
import styles from './Toast.module.css'

// La región live siempre está en el DOM para que los lectores de pantalla anuncien el cambio de texto.
function Toast({ message, onHide, duration = 3000 }) {
  useEffect(() => {
    if (!message) return undefined
    const t = setTimeout(onHide, duration)
    return () => clearTimeout(t)
  }, [message, onHide, duration])

  return (
    <div role="status" aria-live="polite" className={styles.region}>
      {message && <p className={styles.toast}>{message}</p>}
    </div>
  )
}

export default Toast
