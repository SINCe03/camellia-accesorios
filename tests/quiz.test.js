import { describe, expect, it } from 'vitest'
import { getProductsByStone, getStoneById } from '../src/data/index.js'
import { computeIntention, intentions, questions } from '../src/data/quiz.js'

describe('quiz', () => {
  const [q1, q2, q3] = questions
  const combos = []
  for (const a of q1.options)
    for (const b of q2.options)
      for (const c of q3.options) combos.push({ [q1.id]: a.id, [q2.id]: b.id, [q3.id]: c.id })

  it('todas las combinaciones dan una piedra válida con productos', () => {
    expect(combos.length).toBe(q1.options.length * q2.options.length * q3.options.length)
    for (const answers of combos) {
      const id = computeIntention(answers)
      expect(id).toBeTruthy()
      const intention = intentions.find((i) => i.id === id)
      expect(intention).toBeDefined()
      expect(getStoneById(intention.stoneId)).toBeDefined()
      expect(getProductsByStone(intention.stoneId).length).toBeGreaterThan(0)
    }
  })
  it('cada intención apunta a una piedra con productos', () => {
    intentions.forEach((i) => {
      expect(getStoneById(i.stoneId)).toBeDefined()
      expect(getProductsByStone(i.stoneId).length).toBeGreaterThan(0)
    })
  })
})
