import { getCategoryById, getStoneById } from '../../data/index.js'
import { formatPrice } from '../../utils/format.js'
import FavoriteButton from '../FavoriteButton/FavoriteButton.jsx'
import styles from './ProductCard.module.css'

function ProductCard({ product, onOpen }) {
  const category = getCategoryById(product.category)
  const stones = product.stones.map(getStoneById).filter(Boolean)

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={product.image}
          alt={`${product.name}: ${product.summary}`}
          width="600"
          height="750"
          loading="lazy"
          decoding="async"
          className={styles.image}
        />
        <FavoriteButton product={product} className={styles.fav} />
      </div>
      <div className={styles.body}>
        <span className="eyebrow">{category?.name}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.summary}>{product.summary}</p>
        {product.charm && <p className={styles.charm}>Dije: {product.charm}</p>}
        {stones.length > 0 && (
          <ul className={styles.stones} aria-label="Piedras">
            {stones.map((s) => (
              <li key={s.id} className="chip" style={{ background: s.color }}>
                {s.name}
              </li>
            ))}
          </ul>
        )}
        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <button
            type="button"
            className={styles.open}
            onClick={(e) => onOpen(product, e.currentTarget)}
            aria-label={`Ver detalle de ${product.name}`}
          >
            Ver detalle
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
