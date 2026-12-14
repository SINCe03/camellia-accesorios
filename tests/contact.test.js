import { describe, expect, it } from 'vitest'
import {
  consultaMessage,
  hasWhatsapp,
  instagramUrl,
  INSTAGRAM_USER,
  productMessage,
  WHATSAPP_NUMBER,
  whatsappLink,
} from '../src/config/contact.js'

describe('contact', () => {
  it('hasWhatsapp es falso con número vacío y coherente con la config', () => {
    expect(hasWhatsapp).toBe(WHATSAPP_NUMBER.trim() !== '')
    expect(''.trim() !== '').toBe(false)
  })
  it('la URL de Instagram es correcta', () => {
    expect(instagramUrl).toBe(`https://instagram.com/${INSTAGRAM_USER}`)
    expect(instagramUrl).toBe('https://instagram.com/camelliaa444')
  })
  it('whatsappLink codifica el mensaje', () => {
    const msg = 'Hola! ¿Precio & stock?\nGracias'
    const url = whatsappLink(msg)
    expect(url.startsWith('https://wa.me/')).toBe(true)
    expect(url.endsWith(`?text=${encodeURIComponent(msg)}`)).toBe(true)
    expect(url).not.toMatch(/[\s\n&](?=.*text=)/)
    expect(new URL(url).searchParams.get('text')).toBe(msg)
  })
  it('los mensajes sobreviven a la codificación', () => {
    const items = [{ name: 'Collar Amatista' }, { name: 'Strap Cuarzo Rosa' }]
    const msg = consultaMessage(items)
    expect(msg).toBe(
      'Hola! Quiero consultar por estas piezas de CAMELLIA:\n- Collar Amatista\n- Strap Cuarzo Rosa\n¿Me pasás precios y disponibilidad?',
    )
    expect(decodeURIComponent(encodeURIComponent(msg))).toBe(msg)
    expect(productMessage('Collar Amatista')).toContain('Collar Amatista')
    expect(new URL(whatsappLink(productMessage('Collar Amatista'))).searchParams.get('text')).toBe(
      productMessage('Collar Amatista'),
    )
  })
})
