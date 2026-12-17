import type { ReactNode } from 'react'
import styles from '@/scss/components/ShinyText.module.scss'

interface Props {
  children: ReactNode
  className?: string
}

// ReactBits "ShinyText" — a light sheen sweeping across the text, pure CSS.
export default function ShinyText({ children, className = '' }: Props) {
  return <span className={`${styles.shiny} ${className}`}>{children}</span>
}
