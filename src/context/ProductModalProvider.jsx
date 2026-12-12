import { useCallback, useMemo, useRef, useState } from 'react'
import ProductModal from '../components/ProductModal/ProductModal.jsx'
import { ProductModalContext } from './ProductModalContext.js'

export function ProductModalProvider({ children }) {
  const [product, setProduct] = useState(null)
  const openerRef = useRef(null)

  const openProduct = useCallback((p, openerEl) => {
    openerRef.current = openerEl ?? null
    setProduct(p)
  }, [])

  const handleClose = useCallback(() => {
    setProduct(null)
    const opener = openerRef.current
    openerRef.current = null
    if (opener && opener.isConnected) opener.focus()
  }, [])

  const value = useMemo(() => ({ openProduct }), [openProduct])

  return (
    <ProductModalContext.Provider value={value}>
      {children}
      <ProductModal product={product} onClose={handleClose} />
    </ProductModalContext.Provider>
  )
}
