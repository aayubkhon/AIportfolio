import { useRef, type ElementType, type PointerEvent, type ReactNode } from 'react'
import styles from '@/scss/components/SpotlightCard.module.scss'

interface Props {
  children: ReactNode
  as?: ElementType
  className?: string
}

// ReactBits "SpotlightCard" — a soft glow that follows the cursor. Position is
// pushed through CSS custom properties so React never re-renders on move.
export default function SpotlightCard({ children, as, className = '' }: Props) {
  const Tag = (as ?? 'div') as ElementType
  const ref = useRef<HTMLElement>(null)

  function handleMove(e: PointerEvent<HTMLElement>) {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  return (
    <Tag ref={ref} className={`${styles.spotlight} ${className}`} onPointerMove={handleMove}>
      {children}
    </Tag>
  )
}
