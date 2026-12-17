import { Reveal } from '@repo/ui'
import type { Profile } from '@/libs/types/portfolio.types'
import { ArrowRightIcon, SparkleIcon } from '@/libs/components/Icons/Icons'
import BlurText from '@/libs/components/BlurText/BlurText'
import Magnet from '@/libs/components/Magnet/Magnet'
import styles from '@/scss/components/Hero.module.scss'

interface Props {
  profile: Profile
  t: { availability: string; tagline: string; viewWork: string; askAI: string }
}

// Oversized name + tagline. The bento grid below it is a separate component.
export default function Hero({ profile, t }: Props) {
  const [firstName, ...rest] = profile.name.split(' ')

  return (
    <div className={styles.hero}>
      <Reveal className={styles.label} visibleClassName={styles.in}>
        <span className={styles.bracket}>[</span>
        {profile.role}
        <span className={styles.bracket}>]</span>
      </Reveal>

      <BlurText
        as="h1"
        className={styles.name}
        segments={[{ text: firstName }, { text: `${rest.join(' ')}.`, className: styles.grad }]}
      />

      <Reveal className={styles.foot} visibleClassName={styles.in}>
        <p className={styles.tagline}>{t.tagline}</p>

        <div className={styles.actions}>
          <Magnet>
            <a href="#work" className={styles.primary}>
              {t.viewWork} <ArrowRightIcon width={17} height={17} />
            </a>
          </Magnet>
          <Magnet>
            <a href="#assistant" className={styles.secondary}>
              <SparkleIcon width={17} height={17} /> {t.askAI}
            </a>
          </Magnet>
        </div>
      </Reveal>
    </div>
  )
}
