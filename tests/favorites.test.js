import { describe, expect, it } from 'vitest'
import { parseStoredIds } from '../src/utils/favoritesStorage.js'

const valid = ['a', 'b', 'c']

describe('parseStoredIds', () => {
  it('lee una lista válida en orden', () => {
    expect(parseStoredIds('["b","a"]', valid)).toEqual(['b', 'a'])
  })
  it('tolera null, vacío y JSON inválido', () => {
    expect(parseStoredIds(null, valid)).toEqual([])
    expect(parseStoredIds('', valid)).toEqual([])
    expect(parseStoredIds('{no es json', valid)).toEqual([])
  })
  it('descarta lo que no es array', () => {
    expect(parseStoredIds('{"a":1}', valid)).toEqual([])
    expect(parseStoredIds('"a"', valid)).toEqual([])
    expect(parseStoredIds('42', valid)).toEqual([])
  })
  it('descarta ids inexistentes, no-string y repetidos', () => {
    expect(parseStoredIds('["a","zzz",1,null,"a","c"]', valid)).toEqual(['a', 'c'])
  })
})
