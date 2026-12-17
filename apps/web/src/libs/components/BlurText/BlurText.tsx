import { Fragment, type ElementType } from 'react'
import { useReveal } from '@repo/ui'
import type { BlurSegment } from '@/libs/types/effects.types'
import styles from '@/scss/components/BlurText.module.scss'

interface Props {
  segments: BlurSegment[]
  as?: ElementType
  className?: string
}

// ReactBits "BlurText" — words come into focus one after another once the
// heading scrolls into view. Stagger lives in SCSS (nth-child), not inline styles.
export default function BlurText({ segments, as, className = '' }: Props) {
  const Tag = (as ?? 'span') as ElementType
  const { ref, visible } = useReveal<HTMLElement>()

  const words = segments.flatMap((seg) =>
    seg.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, className: seg.className ?? '' }))
  )

  return (
    <Tag ref={ref} className={`${className} ${visible ? styles.in : ''}`}>
      {words.map((w, i) => (
        <Fragment key={`${w.word}-${i}`}>
          {i > 0 && ' '}
          <span className={`${styles.word} ${w.className}`}>{w.word}</span>
        </Fragment>
      ))}
    </Tag>
  )
}
