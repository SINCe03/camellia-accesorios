import { useMemo, useState } from 'react'
import { getCategories, getProducts } from '../../data/index.js'
import CategoryFilter from '../CategoryFilter/CategoryFilter.jsx'
import ProductCard from '../ProductCard/ProductCard.jsx'
import ProductModal from '../ProductModal/ProductModal.jsx'
import styles from './Catalog.module.css'

function Catalog() {
  const categories = getCategories()
  const products = getProducts()
  const [selectedCategory, setSelectedCategory] = useState('todos')
  const [selectedProduct, setSelectedProduct] = useState(null)

  const visible = useMemo(
    () =>
      selectedCategory === 'todos'
        ? products
        : products.filter((p) => p.category === selectedCategory),
    [products, selectedCategory],
  )

  return (
    <section id="catalogo" className={`section ${styles.catalog}`} aria-labelledby="titulo-catalogo">
      <div className="container">
        <header className={styles.head}>
          <span className="eyebrow">Nuestras piezas</span>
          <h2 id="titulo-catalogo" className="section-title">
            Catálogo
          </h2>
          <p className={styles.intro}>
            Todo está hecho a mano, así que cada pieza tiene su propio carácter.
            Tocá la que te guste para ver más.
          </p>
        </header>

        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <p className={styles.count} aria-live="polite">
          {visible.length} {visible.length === 1 ? 'producto' : 'productos'}
        </p>

        <div className={styles.grid}>
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={setSelectedProduct} />
          ))}
        </div>
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  )
}

export default Catalog
