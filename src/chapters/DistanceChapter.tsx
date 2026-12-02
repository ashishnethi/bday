import { motion } from 'framer-motion'
import { Dust } from '../components/Dust.tsx'
import { StarField } from '../components/StarField.tsx'
import { distanceCopy } from '../data/birthdayContent.ts'

const path = 'M120 250 Q400 70 680 230'

export function DistanceChapter() {
  const paragraphs = distanceCopy.message.split(/\n\n+/)

  return (
    <section className="chapter night distance center">
      <StarField count={80} />
      <Dust count={12} />
      <div className="stack">
        <motion.h2
          className="serif title"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {distanceCopy.title}
        </motion.h2>
        <div className="map-wrap">
          <svg viewBox="0 0 800 360" className="sky-map" role="img" aria-label={`${distanceCopy.from} to ${distanceCopy.to}`}>
            <defs>
              <linearGradient id="path-gold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#f3c1c8" />
                <stop offset="0.5" stopColor="#f0d7a2" />
                <stop offset="1" stopColor="#e7c4dd" />
              </linearGradient>
              <radialGradient id="city-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0" stopColor="#fff6ea" />
                <stop offset="0.4" stopColor="#e6c98a" />
                <stop offset="1" stopColor="#e6c98a" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path d={path} fill="none" stroke="url(#path-gold)" strokeWidth="2" strokeDasharray="7 10" className="travel-path" />
            {[0, 1.6, 3.2, 4.8].map((begin) => (
              <circle key={begin} r={begin === 0 ? 4 : 2.4} fill={begin === 0 ? '#fff6ea' : '#f3c1c8'}>
                <animateMotion dur="8s" begin={`${begin}s`} repeatCount="indefinite" path={path} />
              </circle>
            ))}
            <circle cx="120" cy="250" r="28" fill="url(#city-glow)" className="pulse" />
            <circle cx="120" cy="250" r="5" fill="#fff6ea" />
            <circle cx="680" cy="230" r="28" fill="url(#city-glow)" className="pulse" />
            <circle cx="680" cy="230" r="5" fill="#fff6ea" />
            <text x="120" y="292" textAnchor="middle" className="city-label">
              {distanceCopy.from}
            </text>
            <text x="680" y="272" textAnchor="middle" className="city-label">
              {distanceCopy.to}
            </text>
          </svg>
        </div>
        <div className="distance-copy">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="serif story-text">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
