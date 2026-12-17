import styles from '@/scss/components/Marquee.module.scss'

interface Props {
  items: string[]
  className?: string
  reverse?: boolean
}

// ReactBits "LogoLoop"-style ticker. The list is rendered twice so the CSS
// translate can loop seamlessly; the copy is hidden from screen readers.
export default function Marquee({ items, className = '', reverse = false }: Props) {
  return (
    <div className={`${styles.marquee} ${reverse ? styles.reverse : ''} ${className}`}>
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <ul key={copy} className={styles.list} aria-hidden={copy === 1 ? true : undefined}>
            {items.map((item) => (
              <li key={item} className={styles.item}>
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
