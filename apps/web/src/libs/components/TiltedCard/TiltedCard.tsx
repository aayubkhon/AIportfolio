import { useRef, type PointerEvent, type ReactNode } from 'react'
import styles from '@/scss/components/TiltedCard.module.scss'

interface Props {
  children: ReactNode
  className?: string
  // max rotation in degrees at the card edge
  maxTilt?: number
}

// ReactBits "TiltedCard" — 3D tilt toward the cursor plus a slight lift.
export default function TiltedCard({ children, className = '', maxTilt = 10 }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  function handleMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    // -0.5 … 0.5 from the centre
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--tilt-x', `${(-y * maxTilt * 2).toFixed(2)}deg`)
    el.style.setProperty('--tilt-y', `${(x * maxTilt * 2).toFixed(2)}deg`)
  }

  function handleLeave() {
    ref.current?.style.removeProperty('--tilt-x')
    ref.current?.style.removeProperty('--tilt-y')
  }

  return (
    <div
      ref={ref}
      className={`${styles.stage} ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className={styles.card}>{children}</div>
    </div>
  )
}
