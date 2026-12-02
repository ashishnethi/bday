import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MemoryArt } from '../components/Art.tsx'
import { FrameImage } from '../components/FrameImage.tsx'
import { memories, memoriesCopy } from '../data/birthdayContent.ts'
import { useNav } from '../nav.tsx'

export function MemoriesChapter() {
  const reduced = useReducedMotion()
  const { setLocked } = useNav()
  const [active, setActive] = useState<number | null>(null)
  const [flipped, setFlipped] = useState(false)
  const photo = active === null ? null : memories[active]

  useEffect(() => () => setLocked(false), [setLocked])

  useEffect(() => {
    if (active === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLocked(false)
        setFlipped(false)
        setActive(null)
      }
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault()
        const direction = event.key === 'ArrowRight' ? 1 : -1
        setFlipped(false)
        setActive((current) => {
          if (current === null) return current
          return (current + direction + memories.length) % memories.length
        })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, setLocked])

  function open(index: number) {
    setLocked(true)
    setFlipped(false)
    setActive(index)
  }

  function close() {
    setLocked(false)
    setFlipped(false)
    setActive(null)
  }

  function step(direction: number) {
    setFlipped(false)
    setActive((current) => {
      if (current === null) return current
      return (current + direction + memories.length) % memories.length
    })
  }

  return (
    <section className="chapter linen memories">
      <div className="stack">
        <header className="intro">
          <h2 className="serif title ink">{memoriesCopy.title}</h2>
          <p className="intro-text">{memoriesCopy.text}</p>
        </header>
        <div className="memory-grid">
          {memories.map((memory, index) => (
            <motion.button
              key={memory.id}
              type="button"
              className="polaroid"
              initial={reduced ? false : { opacity: 0, y: 28, rotate: memory.tilt }}
              animate={{ opacity: 1, y: 0, rotate: reduced ? 0 : memory.tilt }}
              transition={{ delay: 0.12 * index, duration: 0.7 }}
              onClick={() => open(index)}
            >
              <span className="tape" aria-hidden />
              <FrameImage
                src={memory.src}
                alt={memory.caption}
                focus={memory.focus}
                zoom={memory.zoom}
                fallback={<MemoryArt variant={memory.art} />}
              />
              <span className="cap-script">{memory.caption}</span>
              <span className="cap-date">{memory.date}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {photo && active !== null && (
        <div className="viewer" role="dialog" aria-modal="true" aria-label={photo.caption}>
          <button type="button" className="icon-btn viewer-close" onClick={close} aria-label={memoriesCopy.close}>
            <X size={18} />
          </button>
          <button type="button" className="icon-btn viewer-arrow left" onClick={() => step(-1)} aria-label="Previous photograph">
            <ChevronLeft size={22} />
          </button>
          <div className="viewer-stage">
            <motion.div
              className="viewer-card"
              style={{ transformStyle: 'preserve-3d' }}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: reduced ? 0.2 : 0.7 }}
            >
              <div className="viewer-front">
                <FrameImage src={photo.src} alt={photo.caption} focus={photo.focus} zoom={photo.zoom} fallback={<MemoryArt variant={photo.art} />} />
                <p className="cap-script">{photo.caption}</p>
                <p className="cap-date">{photo.date}</p>
              </div>
              <div className="viewer-back">
                <p className="script">{photo.note}</p>
              </div>
            </motion.div>
            <button type="button" className="btn btn-solid" onClick={() => setFlipped((value) => !value)}>
              {flipped ? memoriesCopy.turnBack : memoriesCopy.turn}
            </button>
            <p className="viewer-count">
              {active + 1} / {memories.length}
            </p>
          </div>
          <button type="button" className="icon-btn viewer-arrow right" onClick={() => step(1)} aria-label="Next photograph">
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  )
}
