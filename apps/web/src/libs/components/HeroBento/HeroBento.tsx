import Image from 'next/image'
import { Reveal } from '@repo/ui'
import type { Profile, SocialLink, Stat } from '@/libs/types/portfolio.types'
import { ArrowRightIcon, SparkleIcon, SOCIAL_ICONS } from '@/libs/components/Icons/Icons'
import { BENTO_SOCIALS, HOME_TIME_LABEL, HOME_TIME_ZONE } from '@/data/design'
import SpotlightCard from '@/libs/components/SpotlightCard/SpotlightCard'
import TiltedCard from '@/libs/components/TiltedCard/TiltedCard'
import CountUp from '@/libs/components/CountUp/CountUp'
import ShinyText from '@/libs/components/ShinyText/ShinyText'
import LocalClock from '@/libs/components/LocalClock/LocalClock'
import Marquee from '@/libs/components/Marquee/Marquee'
import styles from '@/scss/components/HeroBento.module.scss'

interface Props {
  profile: Profile
  stats: Stat[]
  socials: SocialLink[]
  skills: string[]
  t: { availability: string; askAI: string; askAISub: string }
}

const STAT_AREAS = ['stat1', 'stat2', 'stat3', 'stat4'] as const

// The bento grid under the hero name: portrait, numbers, status, clock,
// shortcuts and a running list of the stack.
export default function HeroBento({ profile, stats, socials, skills, t }: Props) {
  const shortcuts = socials.filter((s) => BENTO_SOCIALS.includes(s.id))

  return (
    <Reveal className={styles.grid} visibleClassName={styles.in}>
      <TiltedCard className={styles.photo} maxTilt={6}>
        <div className={styles.photoFrame}>
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            fill
            sizes="(max-width: 620px) 100vw, (max-width: 980px) 34vw, 300px"
            className={styles.photoImg}
            priority
          />
          <span className={styles.alias}>{profile.alias}</span>
        </div>
      </TiltedCard>

      {stats.map((stat, i) => (
        <SpotlightCard key={stat.label} className={`${styles.tile} ${styles[STAT_AREAS[i]]}`}>
          <CountUp value={stat.value} className={styles.statValue} />
          <span className={styles.statLabel}>{stat.label}</span>
        </SpotlightCard>
      ))}

      <SpotlightCard className={`${styles.tile} ${styles.avail}`}>
        <span className={styles.tileLabel}>Status</span>
        <p className={styles.availText}>
          <span className={styles.pulse} aria-hidden="true" />
          <ShinyText>{t.availability}</ShinyText>
        </p>
      </SpotlightCard>

      <SpotlightCard className={`${styles.tile} ${styles.clock}`}>
        <span className={styles.tileLabel}>{profile.location}</span>
        <LocalClock timeZone={HOME_TIME_ZONE} className={styles.clockTime} />
        <span className={styles.clockZone}>{HOME_TIME_LABEL}</span>
      </SpotlightCard>

      <a href="#assistant" className={`${styles.tile} ${styles.ask}`}>
        <span className={styles.askIcon}>
          <SparkleIcon width={20} height={20} />
        </span>
        <span className={styles.askBody}>
          <strong>{t.askAI}</strong>
          <span>{t.askAISub}</span>
        </span>
        <ArrowRightIcon width={22} height={22} className={styles.askArrow} />
      </a>

      <SpotlightCard className={`${styles.tile} ${styles.social}`}>
        <span className={styles.tileLabel}>Links</span>
        <ul className={styles.socialList}>
          {shortcuts.map((s) => {
            const Icon = SOCIAL_ICONS[s.id]
            const external = s.href.startsWith('http')
            return (
              <li key={s.id}>
                <a
                  href={s.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  aria-label={s.label}
                >
                  <Icon width={19} height={19} />
                </a>
              </li>
            )
          })}
        </ul>
      </SpotlightCard>

      <div className={`${styles.tile} ${styles.stack}`}>
        <Marquee items={skills} />
      </div>
    </Reveal>
  )
}
