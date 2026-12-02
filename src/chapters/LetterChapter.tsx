import { motion } from 'framer-motion'
import { Bloom } from '../components/Art.tsx'
import { Dust } from '../components/Dust.tsx'
import { letterCopy } from '../data/birthdayContent.ts'

const paragraphs = letterCopy.body.split(/\n\n+/).map((line) => line.trim()).filter(Boolean)

export function LetterChapter({ onAdvance }: { onAdvance: () => void }) {
  return (
    <section className="chapter candlelit letter-chapter">
      <Dust count={14} />
      <div className="stack">
        <motion.h2
          className="serif title letter-heading"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {letterCopy.title}
        </motion.h2>
        <article className="paper">
          <Bloom className="paper-flower left" />
          <Bloom className="paper-flower right" />
          {paragraphs.map((paragraph, index) => (
            <motion.p
              key={paragraph}
              className="script"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + index * 0.12, duration: 0.55 }}
            >
              {paragraph}
            </motion.p>
          ))}
        </article>
        <div className="letter-action">
          <button type="button" className="btn" onClick={onAdvance}>
            {letterCopy.surprise}
          </button>
        </div>
      </div>
    </section>
  )
}
