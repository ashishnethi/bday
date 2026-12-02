import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { smileNotes, smilesCopy } from '../data/birthdayContent.ts'

export function SmileChapter() {
  const reduced = useReducedMotion()
  const [flipped, setFlipped] = useState<Record<string, boolean>>({})
  const [seen, setSeen] = useState<string[]>([])
  const opened = seen.length

  function toggle(id: string) {
    setFlipped((current) => ({ ...current, [id]: !current[id] }))
    setSeen((current) => (current.includes(id) ? current : [...current, id]))
  }

  return (
    <section className="chapter linen smiles">
      <div className="stack">
        <header className="intro">
          <h2 className="serif title ink">{smilesCopy.title}</h2>
          <p className="opened-count" aria-live="polite">
            {opened === 0 ? smilesCopy.empty : smilesCopy.count(opened, smileNotes.length)}
          </p>
        </header>
        <div className="note-grid">
          {smileNotes.map((note, index) => {
            const isOpen = Boolean(flipped[note.id])
            return (
              <button
                key={note.id}
                type="button"
                className={`note ${isOpen ? 'is-open' : ''}`}
                style={{ transform: reduced ? undefined : `rotate(${(index % 2 === 0 ? -3 : 2.4) + (index % 3) * 0.4}deg)` }}
                onClick={() => toggle(note.id)}
                aria-pressed={isOpen}
              >
                <motion.span
                  className="note-inner"
                  style={{ transformStyle: 'preserve-3d' }}
                  animate={{ rotateY: isOpen ? 180 : 0 }}
                  transition={{ duration: reduced ? 0.15 : 0.65 }}
                >
                  <span className="note-face note-front">
                    <span className="script">{note.front}</span>
                  </span>
                  <span className="note-face note-back">
                    <span className="script">{note.back}</span>
                  </span>
                </motion.span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
