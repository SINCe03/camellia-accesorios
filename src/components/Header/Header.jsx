import { useState } from 'react'
import styles from './Header.module.css'

const links = [
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#piedras', label: 'Piedras' },
  { href: '#contacto', label: 'Contacto' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.brand} onClick={close}>
          <img
            src="/images/brand/logo.jpg"
            alt=""
            width="44"
            height="44"
            className={styles.logo}
            loading="eager"
          />
          <span className={styles.name}>
            CAMELLIA <small>accesorios</small>
          </span>
        </a>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          <span className={`${styles.burger} ${open ? styles.burgerOpen : ''}`} aria-hidden="true" />
        </button>

        <nav
          id="menu-principal"
          aria-label="Principal"
          className={`${styles.nav} ${open ? styles.navOpen : ''}`}
        >
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
