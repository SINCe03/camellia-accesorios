import { useCallback, useEffect, useMemo, useState } from 'react'
import { getProducts } from '../data/index.js'
import { FavoritesContext } from './FavoritesContext.js'
import { parseStoredIds } from '../utils/favoritesStorage.js'

const STORAGE_KEY = 'camellia:consulta'

function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return parseStoredIds(raw, getProducts().map((p) => p.id))
  } catch {
    return []
  }
}

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(readStored)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    } catch {
      // almacenamiento no disponible: la lista sigue funcionando en memoria
    }
  }, [ids])

  const toggle = useCallback((id) => {
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])
  const remove = useCallback((id) => setIds((prev) => prev.filter((x) => x !== id)), [])
  const clear = useCallback(() => setIds([]), [])
  const openDrawer = useCallback(() => setIsOpen(true), [])
  const closeDrawer = useCallback(() => setIsOpen(false), [])

  const value = useMemo(() => {
    const byId = new Map(getProducts().map((p) => [p.id, p]))
    return {
      ids,
      items: ids.map((id) => byId.get(id)).filter(Boolean),
      count: ids.length,
      has: (id) => ids.includes(id),
      toggle,
      remove,
      clear,
      isOpen,
      openDrawer,
      closeDrawer,
    }
  }, [ids, isOpen, toggle, remove, clear, openDrawer, closeDrawer])

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
