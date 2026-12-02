import { motion } from 'framer-motion'
import { Dust } from '../components/Dust.tsx'
import { finaleCopy } from '../data/birthdayContent.ts'

const paragraphs = finaleCopy.message.split(/\n\n+/).map((line) => line.trim()).filter(Boolean)

export function FinaleChapter({ onRestart }: { onRestart: () => void }) {
  return (
    <section className="chapter dawn finale center">
      <Dust count={18} tone="dark" />
      <div className="stack finale-layout">
        <div className="heart-wrap" aria-hidden>
          <svg viewBox="0 0 200 180" className="heart-constellation">
            {[
              [40, 70],
              [70, 42],
              [100, 58],
              [130, 42],
              [160, 70],
              [148, 108],
              [100, 148],
              [52, 108],
            ].map(([x, y], index) => (
              <motion.circle
                key={`${x}-${y}`}
                cx={x}
                cy={y}
                r="2.4"
                fill="#c45d73"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.08 }}
              />
            ))}
            <motion.path
              d="M100 150C48 112 28 78 48 54c16-18 36-12 52 8 16-20 36-26 52-8 20 24 0 58-52 96z"
              fill="rgba(227, 154, 171, 0.18)"
              stroke="#c45d73"
              strokeWidth="1.6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </svg>
        </div>
        {paragraphs.map((paragraph, index) => (
          <motion.p
            key={paragraph}
            className={index === paragraphs.length - 1 ? 'serif birthday-title small' : 'serif story-text ink'}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.18 }}
          >
            {paragraph}
          </motion.p>
        ))}
        <p className="script signoff">{finaleCopy.signoff}</p>
        <button type="button" className="btn btn-solid" onClick={onRestart}>
          {finaleCopy.again}
        </button>
      </div>
    </section>
  )
}
