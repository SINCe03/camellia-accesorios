const ars = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 })

export const formatPrice = (price) =>
  price == null ? 'Consultar precio' : ars.format(price)
