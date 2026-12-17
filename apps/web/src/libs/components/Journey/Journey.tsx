import { Reveal } from '@repo/ui'
import type { ExperienceItem } from '@/libs/types/portfolio.types'
import type { SectionCopy } from '@/libs/types/content.types'
import SectionHeading from '@/libs/components/SectionHeading/SectionHeading'
import styles from '@/scss/components/Journey.module.scss'

interface Props {
  experience: ExperienceItem[]
  t: SectionCopy
}

// A ledger rather than a timeline: period · role · what I did, one row each.
export default function Journey({ experience, t }: Props) {
  return (
    <>
      <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <ol className={styles.list}>
        {experience.map((item, i) => (
          <Reveal
            key={item.id}
            as="li"
            className={styles.row}
            visibleClassName={styles.rowIn}
            delay={i * 70}
          >
            <span className={styles.period}>{item.period}</span>

            <div className={styles.main}>
              <h3>{item.role}</h3>
              <p className={styles.company}>
                {item.company} <span className={styles.sep}>/</span> {item.location}
              </p>
            </div>

            <ul className={styles.bullets}>
              {item.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </>
  )
}
