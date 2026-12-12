export const intentions = [
  { id: 'amor', label: 'Amor y amor propio', stoneId: 'cuarzo-rosa' },
  { id: 'proteccion', label: 'Protección', stoneId: 'ojo-de-tigre' },
  { id: 'calma', label: 'Calma y menos ansiedad', stoneId: 'amatista' },
  { id: 'prosperidad', label: 'Prosperidad y éxito', stoneId: 'citrino' },
  { id: 'energia', label: 'Energía y fuerza', stoneId: 'coral-rojo' },
  { id: 'intuicion', label: 'Intuición y claridad', stoneId: 'lapislazuli' },
]

// Preguntas 1 y 2: cada opción suma puntos a varias intenciones (`scores`): 2 a la principal
// y 1 a dos afines (P1: vecinas del anillo; P2: las dos siguientes). Gana la de mayor puntaje; el empate lo resuelve `computeIntention`.
// Pregunta 3: `category` solo ordena las piezas del resultado (null = sin preferencia).
export const questions = [
  {
    id: 'busco',
    title: '¿Qué estás buscando en este momento?',
    options: [
      { id: 'amor', label: 'Amor, también hacia mí', intentionId: 'amor', scores: { amor: 2, prosperidad: 1, calma: 1 } },
      { id: 'proteccion', label: 'Sentirme protegida', intentionId: 'proteccion', scores: { proteccion: 2, intuicion: 1, energia: 1 } },
      { id: 'calma', label: 'Calma y tranquilidad', intentionId: 'calma', scores: { calma: 2, amor: 1, intuicion: 1 } },
      { id: 'prosperidad', label: 'Prosperidad y éxito', intentionId: 'prosperidad', scores: { prosperidad: 2, energia: 1, amor: 1 } },
      { id: 'energia', label: 'Energía y fuerza', intentionId: 'energia', scores: { energia: 2, proteccion: 1, prosperidad: 1 } },
      { id: 'intuicion', label: 'Intuición y claridad', intentionId: 'intuicion', scores: { intuicion: 2, calma: 1, proteccion: 1 } },
    ],
  },
  {
    id: 'sentir',
    title: '¿Cómo te sentís últimamente?',
    options: [
      { id: 'cabeza', label: 'Con muchas cosas en la cabeza', intentionId: 'calma', scores: { calma: 2, intuicion: 1, proteccion: 1 } },
      { id: 'sin-energia', label: 'Sin energía', intentionId: 'energia', scores: { energia: 2, prosperidad: 1, amor: 1 } },
      { id: 'nuevo', label: 'Con ganas de empezar algo nuevo', intentionId: 'prosperidad', scores: { prosperidad: 2, amor: 1, calma: 1 } },
      { id: 'sensible', label: 'Sensible, necesito cariño', intentionId: 'amor', scores: { amor: 2, calma: 1, intuicion: 1 } },
      { id: 'vulnerable', label: 'Expuesta a lo que me rodea', intentionId: 'proteccion', scores: { proteccion: 2, energia: 1, prosperidad: 1 } },
      { id: 'dudas', label: 'Con dudas, quiero ver claro', intentionId: 'intuicion', scores: { intuicion: 2, proteccion: 1, energia: 1 } },
    ],
  },
  {
    id: 'forma',
    title: '¿Cómo te gusta llevarla?',
    options: [
      { id: 'collar', label: 'Collar', category: 'collares' },
      { id: 'strap', label: 'Strap para el celu', category: 'straps' },
      { id: 'pulsera', label: 'Pulsera', category: 'pulseras' },
      { id: 'igual', label: 'Me da igual', category: null },
    ],
  },
]

// Devuelve el id de la intención ganadora. Empate: primero la principal de P1,
// luego la principal de P2, luego el orden de `intentions`.
export function computeIntention(answers) {
  const scores = {}
  const picks = []
  questions.forEach((q) => {
    const opt = q.options.find((o) => o.id === answers[q.id])
    if (!opt?.scores) return
    picks.push(opt.intentionId)
    Object.entries(opt.scores).forEach(([id, pts]) => {
      scores[id] = (scores[id] ?? 0) + pts
    })
  })
  const rank = (id) => {
    const i = picks.indexOf(id)
    return i === -1 ? picks.length + intentions.findIndex((x) => x.id === id) : i
  }
  const ids = Object.keys(scores)
  ids.sort((a, b) => scores[b] - scores[a] || rank(a) - rank(b))
  return ids[0]
}
