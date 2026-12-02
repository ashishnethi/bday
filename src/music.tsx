import { createContext, useContext, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { musicSrc } from './data/birthdayContent.ts'

type MusicApi = {
  playing: boolean
  volume: number
  toggle: () => void
  setVolume: (value: number) => void
  start: () => void
}

const MusicContext = createContext<MusicApi | null>(null)

export function MusicProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(false)
  const [volume, setVolumeState] = useState(0.45)
  const playingRef = useRef(false)
  const volumeRef = useRef(0.45)
  const modeRef = useRef<'file' | 'pad' | 'pending' | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const ctxRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const fadeToken = useRef(0)

  function ensureContext() {
    if (!ctxRef.current) ctxRef.current = new AudioContext()
    void ctxRef.current.resume()
    return ctxRef.current
  }

  function buildPad(ctx: AudioContext) {
    if (masterRef.current) return
    const master = ctx.createGain()
    master.gain.value = 0
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 980
    master.connect(ctx.destination)
    filter.connect(master)

    ;[130.81, 164.81, 196, 246.94, 293.66].forEach((freq, index) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      osc.detune.value = index % 2 === 0 ? -7 : 6
      gain.gain.value = 0.05 / (1 + index * 0.28)
      osc.connect(gain)
      gain.connect(filter)
      osc.start()
    })

    masterRef.current = master
  }

  function canPlayFile() {
    return new Promise<boolean>((resolve) => {
      const audio = new Audio()
      let settled = false
      const finish = (ok: boolean) => {
        if (settled) return
        settled = true
        if (ok) audioRef.current = audio
        resolve(ok)
      }
      audio.preload = 'auto'
      audio.loop = true
      audio.src = musicSrc
      audio.addEventListener('canplay', () => finish(true), { once: true })
      audio.addEventListener('error', () => finish(false), { once: true })
      window.setTimeout(() => finish(false), 4000)
    })
  }

  function fadeFile(audio: HTMLAudioElement, to: number) {
    const token = ++fadeToken.current
    const from = audio.volume
    const start = performance.now()
    const step = (now: number) => {
      if (token !== fadeToken.current) return
      const progress = Math.min(1, (now - start) / 1000)
      audio.volume = from + (to - from) * progress
      if (progress < 1) requestAnimationFrame(step)
      else if (to === 0) audio.pause()
    }
    requestAnimationFrame(step)
  }

  function fadePad(to: number) {
    const ctx = ctxRef.current
    const master = masterRef.current
    if (!ctx || !master) return
    const gain = master.gain
    gain.cancelScheduledValues(ctx.currentTime)
    gain.setValueAtTime(Math.max(gain.value, 0.0001), ctx.currentTime)
    gain.linearRampToValueAtTime(to, ctx.currentTime + 1.05)
  }

  function applyLevel(level: number) {
    if (modeRef.current === 'file' && audioRef.current && playingRef.current) {
      fadeFile(audioRef.current, level)
    }
    if (modeRef.current === 'pad') fadePad(level * 0.85)
  }

  async function start() {
    ensureContext()
    if (playingRef.current) return
    playingRef.current = true
    setPlaying(true)

    if (!modeRef.current) {
      modeRef.current = 'pending'
      const useFile = await canPlayFile()
      if (useFile && audioRef.current) {
        modeRef.current = 'file'
        audioRef.current.volume = 0
        await audioRef.current.play().catch(() => {
          modeRef.current = 'pad'
          buildPad(ensureContext())
        })
      } else {
        modeRef.current = 'pad'
        buildPad(ensureContext())
      }
    } else if (modeRef.current === 'file' && audioRef.current) {
      await audioRef.current.play().catch(() => undefined)
    } else if (modeRef.current === 'pad') {
      await ensureContext().resume()
    }

    if (!playingRef.current) {
      applyLevel(0)
      return
    }
    applyLevel(volumeRef.current)
  }

  function stop() {
    playingRef.current = false
    setPlaying(false)
    applyLevel(0)
  }

  function toggle() {
    if (playingRef.current) stop()
    else void start()
  }

  function setVolume(value: number) {
    volumeRef.current = value
    setVolumeState(value)
    if (!playingRef.current) return
    if (modeRef.current === 'file' && audioRef.current) audioRef.current.volume = value
    if (modeRef.current === 'pad' && masterRef.current && ctxRef.current) {
      masterRef.current.gain.setTargetAtTime(value * 0.85, ctxRef.current.currentTime, 0.08)
    }
  }

  const api = useMemo<MusicApi>(
    () => ({ playing, volume, toggle, setVolume, start }),
    [playing, volume],
  )

  return <MusicContext.Provider value={api}>{children}</MusicContext.Provider>
}

export function useMusic() {
  const value = useContext(MusicContext)
  if (!value) throw new Error('useMusic must be used within MusicProvider')
  return value
}
