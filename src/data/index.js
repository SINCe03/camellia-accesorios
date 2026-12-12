// Único punto de acceso a los datos. Si más adelante se migra a Supabase,
// solo hay que cambiar este archivo.
import { products } from './products.js'
import { stones } from './stones.js'
import { categories } from './categories.js'
import { intentions, questions } from './quiz.js'

export const getProducts = () => products
export const getStones = () => stones
export const getCategories = () => categories
export const getStoneById = (id) => stones.find((s) => s.id === id)
export const getCategoryById = (id) => categories.find((c) => c.id === id)
export const getQuiz = () => ({ intentions, questions })
export const getProductsByStone = (stoneId) =>
  products.filter((p) => p.stones.includes(stoneId))
