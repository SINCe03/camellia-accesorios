import styles from './CategoryFilter.module.css'

function CategoryFilter({ categories, selected, onSelect }) {
  const options = [{ id: 'todos', name: 'Todos' }, ...categories]

  return (
    <div className={styles.filter} role="group" aria-label="Filtrar por categoría">
      {options.map((c) => (
        <button
          key={c.id}
          type="button"
          className={styles.chip}
          aria-pressed={selected === c.id}
          onClick={() => onSelect(c.id)}
        >
          {c.name}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
