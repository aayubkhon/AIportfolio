import { useRef, type PointerEvent, type ReactNode } from 'react'
import styles from '@/scss/components/Magnet.module.scss'

interface Props {
  children: ReactNode
  className?: string
  // higher = weaker pull
  strength?: number
}

// ReactBits "Magnet" — the child drifts toward the cursor while it's nearby.
// The wrapper's padding (offset by negative margin) widens the pull zone.
export default function Magnet({ children, className = '', strength = 4 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)

  function handleMove(e: PointerEvent<HTMLSpanElement>) {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) / strength
    const dy = (e.clientY - (rect.top + rect.height / 2)) / strength
    el.style.setProperty('--magnet-x', `${dx}px`)
    el.style.setProperty('--magnet-y', `${dy}px`)
  }

  function handleLeave() {
    ref.current?.style.removeProperty('--magnet-x')
    ref.current?.style.removeProperty('--magnet-y')
  }

  return (
    <span
      ref={ref}
      className={`${styles.field} ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <span className={styles.inner}>{children}</span>
    </span>
  )
}
