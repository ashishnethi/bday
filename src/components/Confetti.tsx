import { useEffect, useRef } from 'react'

type Bit = {
  x: number
  y: number
  vx: number
  vy: number
  spin: number
  speed: number
  w: number
  h: number
  color: string
  heart: boolean
  life: number
}

const colors = ['#f3c1c8', '#e8d5a3', '#f6d3c2', '#d9c8ef', '#fff6ea', '#e39aab', '#c6a15b']

export function Confetti({ burst }: { burst: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!burst) return
    const canvas = ref.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = canvas.clientWidth * ratio
    canvas.height = canvas.clientHeight * ratio
    const width = canvas.width
    const height = canvas.height

    const bits: Bit[] = Array.from({ length: 150 }, () => {
      const angle = Math.random() * Math.PI * 2
      const speed = (2.4 + Math.random() * 7) * ratio
      return {
        x: width / 2 + (Math.random() - 0.5) * 40 * ratio,
        y: height * 0.46,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5 * ratio,
        spin: Math.random() * Math.PI,
        speed: (Math.random() - 0.5) * 0.22,
        w: (4 + Math.random() * 7) * ratio,
        h: (7 + Math.random() * 8) * ratio,
        color: colors[Math.floor(Math.random() * colors.length)] ?? '#fff6ea',
        heart: Math.random() > 0.84,
        life: 1,
      }
    })

    let frame = 0
    const tick = () => {
      context.clearRect(0, 0, width, height)
      let alive = false
      for (const bit of bits) {
        bit.vy += 0.085 * ratio
        bit.x += bit.vx
        bit.y += bit.vy
        bit.vx *= 0.992
        bit.spin += bit.speed
        bit.life -= 0.0045
        if (bit.life <= 0) continue
        alive = true
        context.save()
        context.globalAlpha = Math.max(bit.life, 0)
        context.translate(bit.x, bit.y)
        context.rotate(bit.spin)
        context.fillStyle = bit.color
        if (bit.heart) {
          const size = bit.w
          context.beginPath()
          context.moveTo(0, size * 0.35)
          context.bezierCurveTo(-size, -size * 0.35, -size * 0.2, -size, 0, -size * 0.25)
          context.bezierCurveTo(size * 0.2, -size, size, -size * 0.35, 0, size * 0.35)
          context.fill()
        } else {
          context.fillRect(-bit.w / 2, -bit.h / 2, bit.w, bit.h)
        }
        context.restore()
      }
      if (alive) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [burst])

  return <canvas ref={ref} className="confetti" aria-hidden />
}
