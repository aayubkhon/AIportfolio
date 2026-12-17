import { Reveal } from '@repo/ui'
import type { SkillGroup } from '@/libs/types/portfolio.types'
import type { SectionCopy } from '@/libs/types/content.types'
import SectionHeading from '@/libs/components/SectionHeading/SectionHeading'
import SpotlightCard from '@/libs/components/SpotlightCard/SpotlightCard'
import styles from '@/scss/components/Skills.module.scss'

interface Props {
  groups: SkillGroup[]
  t: SectionCopy
}

export default function Skills({ groups, t }: Props) {
  return (
    <>
      <SectionHeading eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

      <div className={styles.grid}>
        {groups.map((group, i) => (
          <Reveal
            key={group.id}
            className={styles.item}
            visibleClassName={styles.itemIn}
            delay={i * 90}
          >
            <SpotlightCard className={styles.card}>
              <div className={styles.head}>
                <span className={styles.glyph} aria-hidden="true">{group.glyph}</span>
                <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className={styles.title}>{group.title}</h3>
              <ul className={styles.tags}>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </>
  )
}
