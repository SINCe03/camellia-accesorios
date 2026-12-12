import { useEffect, useMemo, useRef, useState } from 'react'
import { getProductsByStone, getQuiz, getStoneById } from '../../data/index.js'
import { computeIntention } from '../../data/quiz.js'
import { useProductModal } from '../../hooks/useProductModal.js'
import styles from './Quiz.module.css'

const { intentions, questions } = getQuiz()

function computeResult(answers) {
  const winnerId = computeIntention(answers)
  const intention = intentions.find((i) => i.id === winnerId)
  const stone = getStoneById(intention.stoneId)

  const pref = questions
    .flatMap((q) => q.options)
    .find((o) => o.id === answers.forma)?.category
  const products = [...getProductsByStone(stone.id)].sort(
    (a, b) => Number(b.category === pref) - Number(a.category === pref),
  )
  return { stone, products }
}

function Quiz() {
  const { openProduct } = useProductModal()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [done, setDone] = useState(false)
  const touched = useRef(false)
  const legendRef = useRef(null)
  const resultRef = useRef(null)

  const question = questions[step]
  const isLast = step === questions.length - 1
  const result = useMemo(() => (done ? computeResult(answers) : null), [done, answers])

  useEffect(() => {
    if (!touched.current) return
    if (done) resultRef.current?.focus()
    else legendRef.current?.focus()
  }, [step, done])

  const select = (optionId) => setAnswers((a) => ({ ...a, [question.id]: optionId }))
  const next = () => {
    touched.current = true
    if (isLast) setDone(true)
    else setStep((s) => s + 1)
  }
  const back = () => {
    touched.current = true
    setStep((s) => s - 1)
  }
  const restart = () => {
    touched.current = true
    setAnswers({})
    setDone(false)
    setStep(0)
  }

  return (
    <section id="quiz" className={`section ${styles.quiz}`} aria-labelledby="titulo-quiz">
      <div className="container">
        <header className={styles.head}>
          <span className="eyebrow">Tres preguntas</span>
          <h2 id="titulo-quiz" className="section-title">
            Descubrí tu piedra
          </h2>
          <p className={styles.intro}>
            Contanos cómo estás y te sugerimos la piedra que mejor te acompaña, con sus piezas.
          </p>
        </header>

        <div className={styles.card}>
          {!done ? (
            <form onSubmit={(e) => e.preventDefault()}>
              <p className={styles.progress}>
                Pregunta {step + 1} de {questions.length}
              </p>
              <fieldset className={styles.fieldset} key={question.id}>
                <legend ref={legendRef} tabIndex={-1} className={styles.legend}>
                  {question.title}
                </legend>
                <div className={styles.options}>
                  {question.options.map((o) => (
                    <label key={o.id} className={styles.option}>
                      <input
                        type="radio"
                        name={question.id}
                        value={o.id}
                        checked={answers[question.id] === o.id}
                        onChange={() => select(o.id)}
                        className={styles.radio}
                      />
                      <span className={styles.optionLabel}>{o.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className={styles.nav}>
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={back}
                  disabled={step === 0}
                >
                  Atrás
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={next}
                  disabled={!answers[question.id]}
                >
                  {isLast ? 'Ver resultado' : 'Siguiente'}
                </button>
              </div>
            </form>
          ) : (
            <div className={styles.result}>
              <img
                src={result.stone.image}
                alt={`Piedra ${result.stone.name}`}
                className={styles.stoneImg}
                loading="lazy"
                decoding="async"
              />
              <div className={styles.resultBody}>
                <span className="eyebrow">Tu piedra es</span>
                <h3 ref={resultRef} tabIndex={-1} className={styles.resultTitle}>
                  {result.stone.name}
                </h3>
                <p className={styles.tagline}>{result.stone.tagline}</p>
                <p>{result.stone.meaning}</p>

                <h4 className={styles.piecesTitle}>Piezas con {result.stone.name}</h4>
                <ul className={styles.pieces}>
                  {result.products.map((p) => (
                    <li key={p.id} className={styles.piece}>
                      <img
                        src={p.image}
                        alt=""
                        width="64"
                        height="80"
                        loading="lazy"
                        className={styles.thumb}
                      />
                      <span className={styles.pieceName}>{p.name}</span>
                      <button
                        type="button"
                        className="btn btn--outline"
                        onClick={(e) => openProduct(p, e.currentTarget)}
                        aria-label={`Ver pieza: ${p.name}`}
                      >
                        Ver pieza
                      </button>
                    </li>
                  ))}
                </ul>
                <button type="button" className={`btn btn--outline ${styles.restart}`} onClick={restart}>
                  Volver a empezar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Quiz
