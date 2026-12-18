import Image from 'next/image'
import { Reveal } from '@repo/ui'
import type { Profile, SocialLink } from '@/libs/types/portfolio.types'
import { SparkleIcon, SOCIAL_ICONS } from '@/libs/components/Icons/Icons'
import { CARD_SOCIALS, HOME_TIME_LABEL, HOME_TIME_ZONE } from '@/data/design'
import TiltedCard from '@/libs/components/TiltedCard/TiltedCard'
import ShinyText from '@/libs/components/ShinyText/ShinyText'
import LocalClock from '@/libs/components/LocalClock/LocalClock'
import styles from '@/scss/components/ProfileCard.module.scss'

interface Props {
  profile: Profile
  socials: SocialLink[]
  t: { availability: string; askAI: string }
}

// ReactBits "ProfileCard"-style ID card beside the name: portrait, live
// status, local time and the quickest ways to reach out. Tilts toward the cursor.
export default function ProfileCard({ profile, socials, t }: Props) {
  const shortcuts = socials.filter((s) => CARD_SOCIALS.includes(s.id))

  return (
    <Reveal className={styles.wrap} visibleClassName={styles.in}>
      <div className={styles.glow} aria-hidden="true" />
      <TiltedCard className={styles.stage} maxTilt={7}>
        <article className={styles.card}>
          <div className={styles.photo}>
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="(max-width: 900px) 90vw, 400px"
              className={styles.photoImg}
              priority
            />
            <span className={styles.alias}>{profile.alias}</span>
            <div className={styles.status}>
              <span className={styles.pulse} aria-hidden="true" />
              <ShinyText className={styles.statusText}>{t.availability}</ShinyText>
            </div>
          </div>

          <div className={styles.info}>
            <div className={styles.meta}>
              <span className={styles.metaLabel}>{profile.location}</span>
              <span className={styles.time}>
                <LocalClock timeZone={HOME_TIME_ZONE} />
                <em>{HOME_TIME_LABEL}</em>
              </span>
            </div>

            <div className={styles.actions}>
              <ul className={styles.socials}>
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
                        <Icon width={17} height={17} />
                      </a>
                    </li>
                  )
                })}
              </ul>
              <a href="#assistant" className={styles.ask}>
                <SparkleIcon width={15} height={15} /> {t.askAI}
              </a>
            </div>
          </div>
        </article>
      </TiltedCard>
    </Reveal>
  )
}
