import type { SectionCopy } from '@/libs/types/content.types'
import SectionHeading from '@/libs/components/SectionHeading/SectionHeading'
import ScrollReveal from '@/libs/components/ScrollReveal/ScrollReveal'
import styles from '@/scss/components/About.module.scss'

interface Props {
  t: SectionCopy & { bio: string[] }
}

// The numbers moved into the hero bento; About is now pure reading, lit up
// word by word as it scrolls past.
export default function About({ t }: Props) {
  return (
    <>
      <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <div className={styles.bio}>
        {t.bio.map((para, i) => (
          <ScrollReveal key={i} text={para} className={i === 0 ? styles.lead : styles.para} />
        ))}
      </div>
    </>
  )
}
