import { Reveal } from '@repo/ui'
import type { Profile, SocialLink } from '@/libs/types/portfolio.types'
import { ArrowRightIcon, SOCIAL_ICONS } from '@/libs/components/Icons/Icons'
import EmberSparks from '@/libs/components/EmberSparks/EmberSparks'
import Magnet from '@/libs/components/Magnet/Magnet'
import styles from '@/scss/components/Contact.module.scss'

interface Props {
  profile: Profile
  socials: SocialLink[]
  theme: 'light' | 'dark'
  t: { eyebrow: string; title: string; lead: string; footerBuilt: string }
}

export default function Contact({ profile, socials, theme, t }: Props) {
  const year = new Date().getFullYear()

  return (
    <>
      <Reveal className={styles.cta} visibleClassName={styles.in}>
        <div className={styles.backdrop} aria-hidden="true">
          <EmberSparks theme={theme} density={0.7} />
        </div>

        <div className={styles.content}>
          <span className={styles.eyebrow}>{t.eyebrow}</span>
          <h2 className={styles.title}>{t.title}</h2>
          <p className={styles.lead}>{t.lead}</p>

          <Magnet>
            <a href={`mailto:${profile.email}`} className={styles.mailBtn}>
              {profile.email} <ArrowRightIcon width={18} height={18} />
            </a>
          </Magnet>
        </div>

        <ul className={styles.links}>
          {socials.map((s) => {
            const Icon = SOCIAL_ICONS[s.id]
            const external = s.href.startsWith('http')
            return (
              <li key={s.id}>
                <a
                  href={s.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                >
                  <span className={styles.linkIcon}><Icon width={18} height={18} /></span>
                  <span className={styles.linkText}>
                    <strong>{s.label}</strong>
                    <em>{s.handle}</em>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </Reveal>

      <footer className={styles.footer}>
        <span>© {year} {profile.name}</span>
        <span className={styles.built}>{t.footerBuilt}</span>
      </footer>
    </>
  )
}
