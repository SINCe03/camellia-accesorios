import styles from './StoneCard.module.css'

function StoneCard({ stone }) {
  return (
    <article id={`piedra-${stone.id}`} className={styles.card}>
      <img
        src={stone.image}
        alt={`Piedra ${stone.name}`}
        width="600"
        height="750"
        loading="lazy"
        decoding="async"
        className={styles.image}
      />
      <div className={styles.body}>
        <span className={styles.tag} style={{ background: stone.color }}>
          {stone.tagline}
        </span>
        <h3>{stone.name}</h3>
        <p>{stone.meaning}</p>
      </div>
    </article>
  )
}

export default StoneCard
