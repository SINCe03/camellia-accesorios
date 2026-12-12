import { care, faq } from '../../data/faq.js'
import styles from './Care.module.css'

function Care() {
  return (
    <section id="faq" className={`section ${styles.care}`} aria-labelledby="titulo-faq">
      <div className="container">
        <header className={styles.head}>
          <span className="eyebrow">Cuidados</span>
          <h2 id="titulo-faq" className="section-title">
            Cuidados y preguntas frecuentes
          </h2>
        </header>

        <div className={styles.blocks}>
          <section className={styles.block} aria-labelledby="titulo-cuidados">
            <h3 id="titulo-cuidados" className={styles.subtitle}>
              Cuidados de tu pieza
            </h3>
            <div className={styles.list}>
              {care.map((item) => (
                <details key={item.id} className={styles.item}>
                  <summary className={styles.summary}>{item.title}</summary>
                  <p className={styles.answer}>{item.text}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={styles.block} aria-labelledby="titulo-preguntas">
            <h3 id="titulo-preguntas" className={styles.subtitle}>
              Preguntas frecuentes
            </h3>
            <div className={styles.list}>
              {faq.map((item) => (
                <details key={item.id} className={styles.item}>
                  <summary className={styles.summary}>{item.question}</summary>
                  <p className={styles.answer}>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}

export default Care
