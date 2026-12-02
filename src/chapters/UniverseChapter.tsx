import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Dust } from '../components/Dust.tsx'
import { StarField } from '../components/StarField.tsx'
import { universeCopy } from '../data/birthdayContent.ts'

const stars: [number, number][] = [
  [70, 64],
  [150, 36],
  [236, 96],
  [320, 30],
  [412, 90],
  [530, 48],
  [96, 176],
  [214, 198],
  [430, 186],
  [560, 164],
  [150, 276],
  [320, 292],
  [486, 258],
]

const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [0, 6],
  [2, 7],
  [4, 8],
  [5, 9],
  [6, 10],
  [7, 11],
  [8, 12],
  [10, 11],
  [11, 12],
]

export function UniverseChapter({ onAdvance }: { onAdvance: () => void }) {
  const reduced = useReducedMotion()
  const [ready, setReady] = useState(Boolean(reduced))
  const [index, setIndex] = useState(0)
  const sequence = universeCopy.lines
  const current = sequence[index]
  const done = index >= sequence.length - 1

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), reduced ? 80 : 2100)
    return () => window.clearTimeout(timer)
  }, [reduced])

  useEffect(() => {
    if (!ready || done) return
    const delay = reduced ? 350 : index < 2 ? 2500 : 6800
    const timer = window.setTimeout(() => setIndex((value) => Math.min(sequence.length - 1, value + 1)), delay)
    return () => window.clearTimeout(timer)
  }, [ready, done, index, reduced, sequence.length])

  return (
    <section className="chapter night universe center">
      <StarField count={90} />
      <Dust count={12} />
      <div className="stack universe-layout">
        <div className="sky-stage">
          <svg viewBox="0 0 640 340" className="constellation" aria-hidden>
            {links.map(([from, to], linkIndex) => {
              const start = stars[from]
              const end = stars[to]
              if (!start || !end) return null
              return (
                <motion.path
                  key={`${from}-${to}`}
                  d={`M ${start[0]} ${start[1]} L ${end[0]} ${end[1]}`}
                  stroke="rgba(230, 201, 138, 0.75)"
                  strokeWidth="1.2"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.1, delay: 0.25 + linkIndex * 0.07 }}
                />
              )
            })}
            {stars.map(([x, y], starIndex) => (
              <motion.circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r={starIndex % 3 === 0 ? 3.2 : 2.1}
                fill="#fff6ea"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: starIndex * 0.08, duration: 0.5 }}
              />
            ))}
          </svg>
          <motion.p
            className="constellation-name"
            initial={{ opacity: 0, letterSpacing: '0.7em' }}
            animate={{ opacity: 1, letterSpacing: '0.42em' }}
            transition={{ delay: 1.25, duration: 1.2 }}
          >
            {universeCopy.name}
          </motion.p>
        </div>

        <div className="story-line" aria-live="polite">
          <AnimatePresence mode="wait">
            {ready && current && (
              <motion.p
                key={current.text}
                className={current.kind === 'title' ? 'serif story-title' : 'serif story-text'}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.6 }}
              >
                {current.text}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {ready && (
          <div className="story-actions">
            <button
              type="button"
              className="btn"
              onClick={() => {
                if (done) onAdvance()
                else setIndex((value) => Math.min(sequence.length - 1, value + 1))
              }}
            >
              {done ? universeCopy.done : universeCopy.next}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
