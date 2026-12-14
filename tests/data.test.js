import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { getCategories, getProducts, getStones } from '../src/data/index.js'
import { care, faq } from '../src/data/faq.js'

const publicFile = (url) => join(process.cwd(), 'public', url)
const products = getProducts()
const stones = getStones()
const categories = getCategories()
const unique = (arr) => new Set(arr).size === arr.length

describe('productos', () => {
  it('hay productos y los ids son únicos', () => {
    expect(products.length).toBeGreaterThan(0)
    expect(unique(products.map((p) => p.id))).toBe(true)
  })
  it.each(products.map((p) => [p.id, p]))('%s tiene datos válidos', (_id, p) => {
    expect(categories.map((c) => c.id)).toContain(p.category)
    p.stones.forEach((s) => expect(stones.map((x) => x.id)).toContain(s))
    expect(existsSync(publicFile(p.image))).toBe(true)
    expect(p.name.trim()).not.toBe('')
  })
})

describe('piedras y categorías', () => {
  it('piedras con id único, imagen existente y textos', () => {
    expect(unique(stones.map((s) => s.id))).toBe(true)
    stones.forEach((s) => {
      expect(existsSync(publicFile(s.image))).toBe(true)
      expect(s.name.trim()).not.toBe('')
      expect(s.tagline.trim()).not.toBe('')
      expect(s.meaning.trim()).not.toBe('')
    })
  })
  it('categorías sin duplicados', () => {
    expect(unique(categories.map((c) => c.id))).toBe(true)
    expect(unique(categories.map((c) => c.name))).toBe(true)
  })
})

describe('faq y cuidados', () => {
  it('ids únicos y textos no vacíos', () => {
    expect(unique(faq.map((f) => f.id))).toBe(true)
    expect(unique(care.map((c) => c.id))).toBe(true)
    faq.forEach((f) => {
      expect(f.question.trim()).not.toBe('')
      expect(f.answer.trim()).not.toBe('')
    })
    care.forEach((c) => {
      expect(c.title.trim()).not.toBe('')
      expect(c.text.trim()).not.toBe('')
    })
  })
})
