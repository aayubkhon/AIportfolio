import { useEffect, useRef } from 'react'
import type { Spark } from '@/libs/types/effects.types'
import { SPARK_COLORS } from '@/data/design'
import styles from '@/scss/components/EmberSparks.module.scss'

interface Props {
  theme: 'light' | 'dark'
  // sparks per 10 000 px² of canvas
  density?: number
  className?: string
}

const MAX_SPARKS = 160
const PUSH_RADIUS = 130

function makeSpark(w: number, h: number, anywhere: boolean): Spark {
  return {
    x: Math.random() * w,
    // first batch is scattered so the field isn't empty on load
    y: anywhere ? Math.random() * h : h + Math.random() * 40,
    r: 0.6 + Math.random() ** 2 * 2.2,
    vy: 0.25 + Math.random() * 0.75,
    phase: Math.random() * Math.PI * 2,
    sway: 0.2 + Math.random() * 0.6,
    flicker: 2 + Math.random() * 4,
    color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
  }
}

// Embers drifting up from the bottom edge, flickering as they cool. The
// cursor gently fans them aside. Plain 2D canvas — cheap enough for a hero.
export default function EmberSparks({ theme, density = 0.9, className = '' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // read inside the loop so a theme switch doesn't restart the field
  const themeRef = useRef(theme)

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let w = 0
    let h = 0
    let sparks: Spark[] = []
    const pointer = { x: -9999, y: -9999 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const target = Math.min(MAX_SPARKS, Math.round(((w * h) / 10000) * density))
      sparks = Array.from({ length: target }, (_, i) => sparks[i] ?? makeSpark(w, h, true))
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    const handlePointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
    }
    window.addEventListener('pointermove', handlePointer, { passive: true })

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let last = 0
    let time = 0
    let onScreen = true

    const draw = (now: number) => {
      const step = last ? Math.min((now - last) / 16.67, 3) : 1
      last = now
      time += step / 60

      const dark = themeRef.current === 'dark'
      ctx.clearRect(0, 0, w, h)
      // additive blending makes overlapping embers bloom on dark; on light it would wash out
      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over'

      for (const s of sparks) {
        s.y -= s.vy * step
        s.x += Math.sin(time * s.sway + s.phase) * 0.35 * step

        const dx = s.x - pointer.x
        const dy = s.y - pointer.y
        const dist = Math.hypot(dx, dy)
        if (dist < PUSH_RADIUS && dist > 0.1) {
          const force = (1 - dist / PUSH_RADIUS) * 1.6 * step
          s.x += (dx / dist) * force
          s.y += (dy / dist) * force
        }

        if (s.y < -20 || s.x < -20 || s.x > w + 20) Object.assign(s, makeSpark(w, h, false))

        // cool down as they rise: fade over the top 70% of the canvas
        const height = Math.min(1, Math.max(0, s.y / h) / 0.7)
        const flicker = 0.65 + 0.35 * Math.sin(time * s.flicker + s.phase)
        const alpha = height * flicker * (dark ? 1 : 0.7)
        if (alpha <= 0.01) continue

        ctx.globalAlpha = alpha * 0.18
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r * 5, 0, Math.PI * 2)
        ctx.fill()

        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1

      if (!reduced && onScreen) frame = requestAnimationFrame(draw)
    }

    // stop the loop while the section is scrolled away
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (onScreen) {
        last = 0
        frame = requestAnimationFrame(draw)
      }
    })
    visibility.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibility.disconnect()
      window.removeEventListener('pointermove', handlePointer)
    }
  }, [density])

  return <canvas ref={canvasRef} className={`${styles.canvas} ${className}`} aria-hidden="true" />
}
