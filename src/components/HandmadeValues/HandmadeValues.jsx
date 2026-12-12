import styles from './HandmadeValues.module.css'

const icon = {
  width: 36,
  height: 36,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const values = [
  {
    title: 'Escallas de piedra natural',
    text: 'Cada piedra es única: ninguna pieza es exactamente igual a otra.',
    icon: (
      <svg {...icon}>
        <path d="M12 3l7 5-2 9-5 4-5-4-2-9z" />
        <path d="M5 8h14M12 3l-2 5 2 13 2-13z" />
      </svg>
    ),
  },
  {
    title: 'Gancho mosquetón',
    text: 'Un cierre firme y práctico para colgarlos donde quieras.',
    icon: (
      <svg {...icon}>
        <rect x="6" y="3" width="12" height="18" rx="6" />
        <path d="M12 3v5M9 12h6" />
      </svg>
    ),
  },
  {
    title: 'Hilo de tanza elástica',
    text: 'Resistente y cómodo, se adapta bien a tu muñeca y a tu día a día.',
    icon: (
      <svg {...icon}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="4" r="1.2" />
        <circle cx="20" cy="12" r="1.2" />
        <circle cx="12" cy="20" r="1.2" />
        <circle cx="4" cy="12" r="1.2" />
      </svg>
    ),
  },
]

function HandmadeValues() {
  return (
    <section className={`section ${styles.values}`} aria-labelledby="hecho-a-mano">
      <div className="container">
        <header className={styles.head}>
          <span className="eyebrow">Con dedicación</span>
          <h2 id="hecho-a-mano" className="section-title">
            Hecho a mano
          </h2>
        </header>
        <ul className={styles.list}>
          {values.map((v) => (
            <li key={v.title} className={styles.item}>
              <span className={styles.icon}>{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default HandmadeValues
