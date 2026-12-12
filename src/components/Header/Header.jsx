import { useState } from 'react'
import { useFavorites } from '../../hooks/useFavorites.js'
import styles from './Header.module.css'

const links = [
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#quiz', label: 'Tu piedra' },
  { href: '#piedras', label: 'Piedras' },
  { href: '#faq', label: 'Cuidados' },
  { href: '#contacto', label: 'Contacto' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const { count, openDrawer } = useFavorites()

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
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.fav}
            aria-label={`Lista de consulta, ${count} ${count === 1 ? 'pieza' : 'piezas'}`}
            onClick={() => {
              close()
              openDrawer()
            }}
          >
            <span aria-hidden="true">♡ {count}</span>
          </button>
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
        </div>
      </div>
    </header>
  )
}

export default Header
