import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Music, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { CakeChapter } from './chapters/CakeChapter.tsx'
import { DistanceChapter } from './chapters/DistanceChapter.tsx'
import { EnvelopeChapter } from './chapters/EnvelopeChapter.tsx'
import { FinaleChapter } from './chapters/FinaleChapter.tsx'
import { GiftsChapter } from './chapters/GiftsChapter.tsx'
import { LetterChapter } from './chapters/LetterChapter.tsx'
import { MemoriesChapter } from './chapters/MemoriesChapter.tsx'
import { OpeningChapter } from './chapters/OpeningChapter.tsx'
import { SmileChapter } from './chapters/SmileChapter.tsx'
import { UniverseChapter } from './chapters/UniverseChapter.tsx'
import { chapterMeta } from './data/birthdayContent.ts'
import { MusicProvider, useMusic } from './music.tsx'
import { NavProvider, useNav } from './nav.tsx'

const last = chapterMeta.length - 1

function Stage() {
  const [chapter, setChapter] = useState(0)
  const reduced = useReducedMotion()
  const { locked } = useNav()
  const music = useMusic()
  const meta = chapterMeta[chapter]

  function go(next: number) {
    setChapter(Math.max(0, Math.min(last, next)))
  }

  useEffect(() => {
    if (meta) document.title = `For Nehu · ${meta.label}`
  }, [meta])

  useEffect(() => {
    const node = document.querySelector<HTMLElement>('.chapter')
    node?.scrollTo({ top: 0 })
  }, [chapter])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target
      if (target instanceof HTMLElement && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return
      if (locked || event.repeat) return
      if (event.key === 'ArrowRight') go(chapter + 1)
      if (event.key === 'ArrowLeft') go(chapter - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [chapter, locked])

  return (
    <main className="shell">
      <div className="grain" aria-hidden />
      <nav className="progress" aria-label="Chapters">
        <div className="dots">
          {chapterMeta.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="dot"
              aria-label={item.label}
              aria-current={index === chapter ? 'step' : undefined}
              onClick={() => go(index)}
            />
          ))}
        </div>
        <p className="progress-label">{meta?.label}</p>
      </nav>

      <div className="music-dock">
        <button
          type="button"
          className={`icon-btn ${music.playing ? 'is-on' : ''}`}
          aria-label={music.playing ? 'Pause music' : 'Play music'}
          aria-pressed={music.playing}
          onClick={music.toggle}
        >
          <Music size={16} />
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={music.volume}
          aria-label="Volume"
          onChange={(event) => music.setVolume(Number(event.target.value))}
        />
        <button type="button" className="icon-btn" aria-label="Experience this little universe again" onClick={() => go(0)}>
          <RotateCcw size={15} />
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={chapter}
          className={locked ? 'chapter-slot above' : 'chapter-slot'}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -18 }}
          transition={{ duration: reduced ? 0.15 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {chapter === 0 && <OpeningChapter onAdvance={() => go(1)} onBegin={music.start} />}
          {chapter === 1 && <EnvelopeChapter onAdvance={() => go(2)} />}
          {chapter === 2 && <UniverseChapter onAdvance={() => go(3)} />}
          {chapter === 3 && <MemoriesChapter />}
          {chapter === 4 && <GiftsChapter />}
          {chapter === 5 && <SmileChapter />}
          {chapter === 6 && <CakeChapter />}
          {chapter === 7 && <DistanceChapter />}
          {chapter === 8 && <LetterChapter onAdvance={() => go(9)} />}
          {chapter === 9 && <FinaleChapter onRestart={() => go(0)} />}
        </motion.div>
      </AnimatePresence>

      {!locked && chapter > 0 && (
        <button type="button" className="nav-arrow prev" aria-label="Previous chapter" onClick={() => go(chapter - 1)}>
          <ChevronLeft size={20} />
        </button>
      )}
      {!locked && chapter < last && chapter !== 0 && (
        <button type="button" className="nav-arrow next" aria-label="Next chapter" onClick={() => go(chapter + 1)}>
          <ChevronRight size={20} />
        </button>
      )}
    </main>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MusicProvider>
        <NavProvider>
          <Stage />
        </NavProvider>
      </MusicProvider>
    </MotionConfig>
  )
}
