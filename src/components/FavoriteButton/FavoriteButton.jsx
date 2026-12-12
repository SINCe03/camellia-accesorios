import { useFavorites } from '../../hooks/useFavorites.js'
import styles from './FavoriteButton.module.css'

function FavoriteButton({ product, className = '' }) {
  const { has, toggle } = useFavorites()
  const active = has(product.id)
  const label = active
    ? `Quitar ${product.name} de tu lista de consulta`
    : `Agregar ${product.name} a tu lista de consulta`

  return (
    <button
      type="button"
      className={`${styles.btn} ${active ? styles.active : ''} ${className}`}
      aria-pressed={active}
      aria-label={label}
      onClick={() => toggle(product.id)}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
        <path
          d="M12 21C12 21 3 15.5 3 9.2A4.7 4.7 0 0 1 12 7.2 4.7 4.7 0 0 1 21 9.2C21 15.5 12 21 12 21Z"
          fill={active ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

export default FavoriteButton
