import styles from './Hero.module.css'

function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.text}>
          <span className="eyebrow">CAMELLIA accesorios</span>
          <h1>
            Accesorios <em>hechos a mano</em> con piedras naturales
          </h1>
          <p className={styles.motto}>Donde el arte y la esencia natural se encuentran.</p>
          <p className={styles.lead}>
            Collares, straps, llaveros y pulseras armados pieza por pieza, con
            escallas de piedras que acompañan tu día. Elegí el que más te
            represente.
          </p>
          <div className={styles.actions}>
            <a href="#catalogo" className="btn">
              Ver catálogo
            </a>
            <a href="#piedras" className="btn btn--outline">
              Conocé las piedras
            </a>
          </div>
        </div>
        <div className={styles.media}>
          <img
            src="/images/productos/strap-cuarzo-rosa-mono.webp"
            alt="Strap de escallas de cuarzo rosa con corazones, estrella y moño plateado"
            width="800"
            height="1000"
            loading="eager"
            decoding="async"
            className={styles.image}
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
