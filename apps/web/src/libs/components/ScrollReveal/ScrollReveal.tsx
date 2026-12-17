import { useEffect, useMemo, useRef, useState, type ElementType } from 'react'
import styles from '@/scss/components/ScrollReveal.module.scss'

interface Props {
  text: string
  as?: ElementType
  className?: string
}

// ReactBits "ScrollReveal" — words brighten one by one as the paragraph
// travels up the viewport. Only the lit-word count lives in state.
export default function ScrollReveal({ text, as, className = '' }: Props) {
  const Tag = (as ?? 'p') as ElementType
  const ref = useRef<HTMLElement>(null)
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text])
  const [lit, setLit] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      requestAnimationFrame(() => setLit(words.length))
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the top enters at 85% of the viewport, 1 when the bottom hits 45%
      const start = vh * 0.85
      const end = vh * 0.45
      const progress = (start - rect.top) / (start - end + rect.height)
      const clamped = Math.min(Math.max(progress, 0), 1)
      setLit(Math.round(clamped * words.length))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    frame = requestAnimationFrame(update)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [words.length])

  return (
    <Tag ref={ref} className={`${styles.text} ${className}`}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className={i < lit ? styles.lit : styles.word}>
          {word}{' '}
        </span>
      ))}
    </Tag>
  )
}
