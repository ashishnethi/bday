import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { GiftArt } from '../components/Art.tsx'
import { Dust } from '../components/Dust.tsx'
import { FrameImage } from '../components/FrameImage.tsx'
import { gifts, giftsCopy } from '../data/birthdayContent.ts'
import type { Gift } from '../data/birthdayContent.ts'
import { useNav } from '../nav.tsx'

type Phase = 'idle' | 'untie' | 'open' | 'shown'

function Present({ gift, phase, large }: { gift: Gift; phase: Phase; large?: boolean }) {
  return (
    <div className={`present wrap-${gift.wrap} phase-${phase} ${large ? 'large' : ''}`} aria-hidden={large ? undefined : true}>
      <div className="present-lid">
        <div className="bow">
          <span className="loop loop-left" />
          <span className="loop loop-right" />
          <span className="knot" />
        </div>
        <div className="lid-face" />
      </div>
      <div className="present-body">
        <span className="ribbon-v" />
        <span className="ribbon-h" />
      </div>
    </div>
  )
}

export function GiftsChapter() {
  const reduced = useReducedMotion()
  const { setLocked } = useNav()
  const [active, setActive] = useState<number | null>(null)
  const [phase, setPhase] = useState<Phase>('idle')
  const gift = active === null ? null : gifts[active]

  useEffect(() => () => setLocked(false), [setLocked])

  useEffect(() => {
    if (active === null) return
    setPhase('idle')
    if (reduced) {
      setPhase('shown')
      return
    }
    const untie = window.setTimeout(() => setPhase('untie'), 420)
    const open = window.setTimeout(() => setPhase('open'), 980)
    const shown = window.setTimeout(() => setPhase('shown'), 1600)
    return () => {
      window.clearTimeout(untie)
      window.clearTimeout(open)
      window.clearTimeout(shown)
    }
  }, [active, reduced])

  function close() {
    setLocked(false)
    setActive(null)
    setPhase('idle')
  }

  return (
    <section className="chapter room gifts center">
      <Dust count={16} />
      <div className="stack">
        <header className="intro">
          <h2 className="serif title">{giftsCopy.title}</h2>
          <p className="intro-text light">{giftsCopy.text}</p>
        </header>
        <div className="gift-row">
          {gifts.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="gift-button"
              onClick={() => {
                setLocked(true)
                setActive(index)
              }}
            >
              <Present gift={item} phase="idle" />
              <span>{item.title}</span>
              <small>{giftsCopy.openHint}</small>
            </button>
          ))}
        </div>
      </div>

      {gift && (
        <div className="gift-modal" role="dialog" aria-modal="true" aria-label={gift.title}>
          <motion.div
            className="gift-stage"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {phase !== 'shown' && <Present gift={gift} phase={phase} large />}
            {phase === 'shown' && (
              <motion.div className="gift-story" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                <FrameImage
                  src={gift.src}
                  alt={gift.title}
                  focus={gift.focus}
                  wide={gift.wide}
                  tall={gift.tall}
                  fallback={<GiftArt variant={gift.art} />}
                />
                <h3 className="serif">{gift.title}</h3>
                <p>{gift.story}</p>
                <button type="button" className="btn" onClick={close}>
                  {giftsCopy.close}
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </section>
  )
}
