import { getStones } from '../../data/index.js'
import StoneCard from '../StoneCard/StoneCard.jsx'
import styles from './Stones.module.css'

function Stones() {
  const stones = getStones()

  return (
    <section id="piedras" className={`section ${styles.stones}`} aria-labelledby="titulo-piedras">
      <div className="container">
        <header className={styles.head}>
          <span className="eyebrow">Energía y significado</span>
          <h2 id="titulo-piedras" className="section-title">
            Significado de las piedras
          </h2>
          <p className={styles.intro}>
            Estos significados vienen de la tradición popular. Conocé qué
            representa cada piedra y elegí la que más resuene con vos.
          </p>
        </header>
        <div className={styles.grid}>
          {stones.map((s) => (
            <StoneCard key={s.id} stone={s} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stones
