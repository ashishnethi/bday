import { writeFileSync } from 'node:fs'

const sampleRate = 44100
const bpm = 72
const beat = 60 / bpm
const bars = 12
const length = bars * 3 * beat

const midi = (note) => 440 * 2 ** ((note - 69) / 12)

function makeBuffers(seconds) {
  const count = Math.ceil(seconds * sampleRate)
  return [new Float32Array(count), new Float32Array(count)]
}

const [left, right] = makeBuffers(length + 2.4)

function mix(index, value, pan) {
  const angle = ((pan + 1) / 2) * (Math.PI / 2)
  left[index] += value * Math.cos(angle)
  right[index] += value * Math.sin(angle)
}

function tone(freq, start, seconds, velocity, pan, color) {
  const from = Math.max(0, Math.floor(start * sampleRate))
  const total = Math.floor((seconds + 1.8) * sampleRate)
  for (let i = 0; i < total; i++) {
    const index = from + i
    if (index >= left.length) break
    const t = i / sampleRate
    const attack = Math.min(1, t / 0.018)
    const body = Math.exp(-t / (0.42 + seconds * 0.55))
    const env = attack * body
    const mod = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * (color === 'melody' ? 5.5 : 3.2))
    const indexAmount = color === 'melody' ? 1.7 : color === 'bass' ? 0.45 : 0.9
    let sample = Math.sin(2 * Math.PI * freq * t + mod * indexAmount)
    sample += 0.28 * Math.sin(2 * Math.PI * freq * 2 * t) * Math.exp(-t * 4.5)
    sample += 0.16 * Math.sin(2 * Math.PI * freq * 0.5 * t)
    if (t < 0.012) {
      const noise = Math.sin(i * 12.9898) * 43758.5453
      const hashed = noise - Math.floor(noise)
      sample += (hashed * 2 - 1) * (1 - t / 0.012) * 0.08
    }
    mix(index, sample * env * velocity * 0.22, pan)
  }
}

function place(note, bar, beatIndex, beats, velocity, pan, color) {
  tone(midi(note), (bar * 3 + beatIndex) * beat, beats * beat, velocity, pan, color)
}

const chords = [60, 57, 53, 55, 60, 57, 53, 55, 60, 53, 55, 60]
const thirds = [4, 3, 4, 4, 4, 3, 4, 4, 4, 4, 4, 4]
const melody = [64, 72, 69, 71, 67, 64, 65, 62, 64, 69, 67, 72]

chords.forEach((root, bar) => {
  const low = root - 24
  place(low, bar, 0, 3, 0.55, -0.45, 'bass')
  place(low + 7, bar, 0, 3, 0.28, -0.2, 'pad')
  place(root, bar, 0, 2.6, 0.16, 0, 'pad')
  place(root + thirds[bar], bar, 0.5, 2.2, 0.12, 0.1, 'pad')
  place(root + 7, bar, 1, 2, 0.1, 0.15, 'pad')
})

melody.forEach((note, bar) => {
  place(note, bar, 0, bar % 4 === 3 ? 2.4 : 2.7, 0.9, 0.28, 'melody')
  if (bar % 2 === 0) place(note + 12, bar, 1.5, 1, 0.18, 0.45, 'melody')
})

const musical = Math.floor(length * sampleRate)
const loopL = left.subarray(0, musical)
const loopR = right.subarray(0, musical)
for (let i = musical; i < left.length; i++) {
  const into = i - musical
  if (into < musical) {
    loopL[into] += left[i] * 0.85
    loopR[into] += right[i] * 0.85
  }
}

let peak = 0
for (let i = 0; i < musical; i++) {
  peak = Math.max(peak, Math.abs(loopL[i]), Math.abs(loopR[i]))
}
const gain = 0.72 / (peak || 1)

const dataBytes = musical * 4
const file = Buffer.alloc(44 + dataBytes)
file.write('RIFF', 0)
file.writeUInt32LE(36 + dataBytes, 4)
file.write('WAVE', 8)
file.write('fmt ', 12)
file.writeUInt32LE(16, 16)
file.writeUInt16LE(1, 20)
file.writeUInt16LE(2, 22)
file.writeUInt32LE(sampleRate, 24)
file.writeUInt32LE(sampleRate * 4, 28)
file.writeUInt16LE(4, 32)
file.writeUInt16LE(16, 34)
file.write('data', 36)
file.writeUInt32LE(dataBytes, 40)

for (let i = 0; i < musical; i++) {
  const l = Math.max(-1, Math.min(1, loopL[i] * gain))
  const r = Math.max(-1, Math.min(1, loopR[i] * gain))
  file.writeInt16LE(Math.round(l * 32767), 44 + i * 4)
  file.writeInt16LE(Math.round(r * 32767), 46 + i * 4)
}

writeFileSync(new URL('../public/assets/music/ambient.wav', import.meta.url), file)
console.log(`wrote ${(file.length / 1024 / 1024).toFixed(2)} MB, ${length.toFixed(1)}s, peak ${peak.toFixed(3)}`)
