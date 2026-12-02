import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Bloom } from '../components/Art.tsx'
import { Confetti } from '../components/Confetti.tsx'
import { Dust } from '../components/Dust.tsx'
import { StarField } from '../components/StarField.tsx'
import { cakeCopy } from '../data/birthdayContent.ts'

const candleColors = ['rose', 'cream', 'rose', 'gold', 'rose', 'cream', 'rose']

export function CakeChapter() {
  const reduced = useReducedMotion()
  const [step, setStep] = useState<'ready' | 'wish' | 'blowing' | 'celebrate'>('ready')
  const [outCount, setOutCount] = useState(0)
  const [burst, setBurst] = useState(0)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const saved = timers.current
    return () => saved.forEach((timer) => window.clearTimeout(timer))
  }, [])

  function blow() {
    if (step === 'blowing' || step === 'celebrate') return
    setStep('blowing')
    candleColors.forEach((_, index) => {
      const timer = window.setTimeout(() => {
        setOutCount(index + 1)
        if (index === candleColors.length - 1) {
          const finale = window.setTimeout(() => {
            setStep('celebrate')
            setBurst((value) => value + 1)
          }, reduced ? 80 : 650)
          timers.current.push(finale)
        }
      }, reduced ? 40 : 280 + index * 340)
      timers.current.push(timer)
    })
  }

  return (
    <section className={`chapter night cake-chapter center ${step === 'blowing' ? 'is-dim' : ''} ${step === 'celebrate' ? 'is-glow' : ''}`}>
      <StarField count={60} />
      <Dust count={10} />
      <Confetti burst={burst} />
      <div className="stack cake-layout" aria-live="polite">
        <div className="cake-copy">
          {step === 'ready' && (
            <>
              <p className="script greeting">{cakeCopy.hello}</p>
              <h2 className="serif title">{cakeCopy.moment}</h2>
              <p className="lede">{cakeCopy.wish}</p>
            </>
          )}
          {step === 'wish' && (
            <>
              <h2 className="serif title">{cakeCopy.kept}</h2>
              <p className="lede">{cakeCopy.official}</p>
            </>
          )}
          {step === 'celebrate' && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h2 className="serif birthday-title">{cakeCopy.title}</h2>
              <p className="lede birthday-message">{cakeCopy.message}</p>
            </motion.div>
          )}
        </div>

        <div className="cake" aria-hidden>
          <div className="candle-row">
            {candleColors.map((color, index) => {
              const out = index < outCount
              return (
                <span key={color + index} className={`candle ${color} ${out ? 'is-out' : ''}`}>
                  <span className="flame" />
                  {out && (
                    <>
                      <span className="smoke one" />
                      <span className="smoke two" />
                    </>
                  )}
                </span>
              )
            })}
          </div>
          <div className="tier tier-top">
            <span className="drip" style={{ left: '14%', height: 14 }} />
            <span className="drip" style={{ left: '38%', height: 22 }} />
            <span className="drip" style={{ left: '62%', height: 16 }} />
            <span className="drip" style={{ left: '80%', height: 20 }} />
            <Bloom className="cake-bloom one" />
          </div>
          <div className="tier tier-mid">
            <span className="band" />
            <Bloom className="cake-bloom two" />
            <Bloom className="cake-bloom three" />
          </div>
          <div className="tier tier-base">
            <span className="drip peach" style={{ left: '10%', height: 18 }} />
            <span className="drip peach" style={{ left: '28%', height: 26 }} />
            <span className="drip peach" style={{ left: '48%', height: 16 }} />
            <span className="drip peach" style={{ left: '70%', height: 24 }} />
            <span className="drip peach" style={{ left: '86%', height: 14 }} />
          </div>
          <div className="plate" />
        </div>

        {step === 'ready' && (
          <button type="button" className="btn" onClick={() => setStep('wish')}>
            {cakeCopy.wishButton}
          </button>
        )}
        {step === 'wish' && (
          <button type="button" className="btn" onClick={blow}>
            {cakeCopy.blow}
          </button>
        )}
      </div>
    </section>
  )
}
