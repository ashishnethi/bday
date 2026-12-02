import { useEffect, useRef } from 'react'

type Star = { x: number; y: number; r: number; phase: number; speed: number; glow: number }

export function StarField({ count = 110 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const stars: Star[] = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.25 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.004 + Math.random() * 0.012,
      glow: 0.3 + Math.random() * 0.7,
    }))

    let frame = 0
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, canvas.clientWidth * ratio)
      canvas.height = Math.max(1, canvas.clientHeight * ratio)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    const draw = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      context.clearRect(0, 0, canvas.width, canvas.height)
      for (const star of stars) {
        if (!reduced) star.phase += star.speed
        const alpha = star.glow * (0.28 + Math.abs(Math.sin(star.phase)) * 0.72)
        context.beginPath()
        context.fillStyle = `rgba(255, 246, 232, ${alpha})`
        context.arc(star.x * canvas.width, star.y * canvas.height, star.r * ratio, 0, Math.PI * 2)
        context.fill()
      }
      frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [count])

  return <canvas ref={ref} className="starfield" aria-hidden />
}
