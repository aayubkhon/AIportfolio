import { useEffect, useState } from 'react'
import { useReveal } from '@repo/ui'

interface Props {
  // display value such as "60K+" — prefix/suffix are kept, the number counts
  value: string
  className?: string
  duration?: number
}

const NUMBER_PATTERN = /^(\D*)(\d+(?:\.\d+)?)(.*)$/

// ReactBits "CountUp" without the spring lib: a rAF ease-out from 0 to the
// target. SSR/no-JS still renders the final value.
export default function CountUp({ value, className, duration = 1800 }: Props) {
  const { ref, visible } = useReveal<HTMLSpanElement>({ threshold: 0.4 })
  // null = not animating, show the real value
  const [frameText, setFrameText] = useState<string | null>(null)

  useEffect(() => {
    if (!visible) return
    const match = NUMBER_PATTERN.exec(value)
    if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const [, prefix, raw, suffix] = match
    const target = parseFloat(raw)
    const decimals = raw.split('.')[1]?.length ?? 0
    let start: number | null = null
    let frame = 0

    const tick = (now: number) => {
      start ??= now
      const t = Math.min((now - start) / duration, 1)
      if (t >= 1) {
        setFrameText(null)
        return
      }
      const eased = 1 - Math.pow(2, -10 * t) // easeOutExpo
      setFrameText(`${prefix}${(target * eased).toFixed(decimals)}${suffix}`)
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [visible, value, duration])

  return (
    <span ref={ref} className={className}>
      {frameText ?? value}
    </span>
  )
}
