import { Reveal } from '@repo/ui'
import type { Stat } from '@/libs/types/portfolio.types'
import CountUp from '@/libs/components/CountUp/CountUp'
import Marquee from '@/libs/components/Marquee/Marquee'
import styles from '@/scss/components/HeroStats.module.scss'

interface Props {
  stats: Stat[]
  skills: string[]
}

// One glass strip under the hero: counters on top, the stack scrolling below.
export default function HeroStats({ stats, skills }: Props) {
  return (
    <Reveal className={styles.strip} visibleClassName={styles.in}>
      <dl className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <dt className={styles.label}>{stat.label}</dt>
            <dd className={styles.value}>
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
      <Marquee items={skills} className={styles.ticker} />
    </Reveal>
  )
}
