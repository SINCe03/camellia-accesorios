// TODO: completar con el número real, con código de país y sin signos (ej: 5491112345678).
export const WHATSAPP_NUMBER = ''

// Instagram del emprendimiento.
export const INSTAGRAM_USER = 'camelliaa444'

export const instagramUrl = `https://instagram.com/${INSTAGRAM_USER}`

export const whatsappLink = (mensaje = '') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`

export const productMessage = (nombre) =>
  `Hola! Me interesa esta pieza de CAMELLIA: ${nombre}. ¿Me pasás el precio?`

export const hasWhatsapp = WHATSAPP_NUMBER.trim() !== ''

export const consultaMessage = (items) =>
  `Hola! Quiero consultar por estas piezas de CAMELLIA:\n${items
    .map((p) => `- ${p.name}`)
    .join('\n')}\n¿Me pasás precios y disponibilidad?`
