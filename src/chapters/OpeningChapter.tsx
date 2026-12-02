import { motion, useReducedMotion } from 'framer-motion'
import { useRef, useState } from 'react'
import { Bloom } from '../components/Art.tsx'
import { Dust } from '../components/Dust.tsx'
import { StarField } from '../components/StarField.tsx'
import { doorCopy } from '../data/birthdayContent.ts'

const ease = [0.22, 1, 0.36, 1] as const

export function OpeningChapter({
  onAdvance,
  onBegin,
}: {
  onAdvance: () => void
  onBegin: () => void
}) {
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState<'idle' | 'opening' | 'through'>('idle')
  const started = useRef(false)
  const open = phase !== 'idle'

  function enter() {
    if (started.current) return
    started.current = true
    onBegin()
    setPhase('opening')
    window.setTimeout(() => setPhase('through'), reduced ? 80 : 1250)
    window.setTimeout(() => onAdvance(), reduced ? 260 : 2680)
  }

  return (
    <section className="chapter night opening">
      <motion.div
        className="opening-world"
        animate={phase === 'through' ? { scale: 1.2, opacity: 0.12 } : { scale: 1, opacity: 1 }}
        transition={{ duration: reduced ? 0.2 : 1.3, ease }}
      >
        <StarField count={130} />
        <Dust count={22} />
        <div className="cloud cloud-a" />
        <div className="cloud cloud-b" />
        <div className="ground" />
        <Bloom className="flower flower-a" />
        <Bloom className="flower flower-b" />
        <Bloom className="flower flower-c" />
        <Bloom className="flower flower-d" />
        <div className="vignette" />

        <div className="opening-copy">
          <motion.p
            className="script greeting"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: open ? 0 : 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            {doorCopy.greeting}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: open ? 0 : 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45 }}
          >
            {doorCopy.title}
          </motion.h1>
          <motion.p
            className="lede"
            initial={{ opacity: 0 }}
            animate={{ opacity: open ? 0 : 1 }}
            transition={{ duration: 0.9, delay: 0.8 }}
          >
            {doorCopy.lede}
          </motion.p>
        </div>

        <div className="door-block">
          <div className="rays" />
          <div className="door-arch">
            <motion.div
              className="door-light"
              animate={{ opacity: open ? 1 : 0.28, scale: open ? 1.35 : 0.72 }}
              transition={{ duration: 1.15, ease }}
            />
            {open &&
              Array.from({ length: 16 }, (_, index) => {
                const angle = (index / 16) * Math.PI * 2
                return (
                  <motion.span
                    key={index}
                    className="burst-dot"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.2 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0.2, 1, 0.5],
                      x: Math.cos(angle) * (80 + (index % 4) * 26),
                      y: Math.sin(angle) * (60 + (index % 3) * 22),
                    }}
                    transition={{ duration: 1.7, ease: 'easeOut', delay: 0.15 }}
                  />
                )
              })}
            <div className="door-3d">
              <motion.div
                className="door-panel left"
                animate={{ rotateY: open ? -78 : 0 }}
                transition={{ duration: reduced ? 0.2 : 1.45, ease, delay: open ? 0.18 : 0 }}
              >
                <span className="panel-line" />
                <span className="diamond" />
                <motion.span
                  className="handle"
                  animate={{ x: open ? 7 : 0 }}
                  transition={{ duration: 0.35 }}
                />
              </motion.div>
              <motion.div
                className="door-panel right"
                animate={{ rotateY: open ? 78 : 0 }}
                transition={{ duration: reduced ? 0.2 : 1.45, ease, delay: open ? 0.18 : 0 }}
              >
                <span className="panel-line" />
                <span className="diamond" />
                <motion.span
                  className="handle"
                  animate={{ x: open ? -7 : 0 }}
                  transition={{ duration: 0.35 }}
                />
              </motion.div>
            </div>
          </div>
        </div>

        <motion.button
          type="button"
          className="btn door-btn"
          onClick={enter}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: phase === 'idle' ? 1 : 0, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          disabled={phase !== 'idle'}
        >
          {doorCopy.button}
        </motion.button>
      </motion.div>
      <motion.div
        className="flash"
        animate={{ opacity: phase === 'through' ? 1 : 0 }}
        transition={{ duration: reduced ? 0.15 : 0.9 }}
      />
    </section>
  )
}
