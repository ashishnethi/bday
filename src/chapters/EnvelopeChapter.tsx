import { motion } from 'framer-motion'
import { useState } from 'react'
import { Dust } from '../components/Dust.tsx'
import { StarField } from '../components/StarField.tsx'
import { envelopeCopy } from '../data/birthdayContent.ts'

const paragraphs = envelopeCopy.message.split(/\n\n+/).map((line) => line.trim())

export function EnvelopeChapter({ onAdvance }: { onAdvance: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <section className="chapter dusk center">
      <StarField count={70} />
      <Dust count={14} />
      <div className="stack envelope-layout">
        <motion.p
          className="kicker"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {envelopeCopy.kicker}
        </motion.p>
        <motion.h2
          className="serif title"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {envelopeCopy.address}
        </motion.h2>

        <div className={`envelope-stage ${open ? 'is-open' : ''}`}>
          <div
            className={`envelope ${open ? 'is-open' : ''}`}
            role={open ? undefined : 'button'}
            tabIndex={open ? undefined : 0}
            aria-label={open ? undefined : envelopeCopy.hint}
            onClick={() => setOpen(true)}
            onKeyDown={(event) => {
              if (!open && (event.key === 'Enter' || event.key === ' ')) {
                event.preventDefault()
                setOpen(true)
              }
            }}
          >
            <div className="env-back" />
            <div className="env-letter" />
            <div className="env-pocket" />
            <div className="env-flap" />
            <div className="seal" aria-hidden>
              N
            </div>
            <p className="env-addressee">{envelopeCopy.name}</p>
          </div>
          {open && (
            <motion.article
              className="pulled-letter"
              initial={{ opacity: 0, y: -36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {paragraphs.map((paragraph, index) => (
                <motion.p
                  key={paragraph}
                  className="script"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + index * 0.16, duration: 0.5 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </motion.article>
          )}
        </div>

        {!open && <p className="hint">{envelopeCopy.hint}</p>}
        {open && (
          <motion.button
            type="button"
            className="btn"
            onClick={onAdvance}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            {envelopeCopy.button}
          </motion.button>
        )}
      </div>
    </section>
  )
}
