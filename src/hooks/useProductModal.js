import { useContext } from 'react'
import { ProductModalContext } from '../context/ProductModalContext.js'

export function useProductModal() {
  const ctx = useContext(ProductModalContext)
  if (!ctx) throw new Error('useProductModal debe usarse dentro de ProductModalProvider')
  return ctx
}
