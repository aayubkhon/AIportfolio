// Visual constants that aren't CSS: spark colours, the home time zone, and
// which socials make it into the profile card.
import type { SocialIcon } from '@/libs/types/portfolio.types'

// amber → ember → rose, same stops as the accent gradient
export const SPARK_COLORS = ['#ffb347', '#ff8a3d', '#ff6a3d', '#ff3d77'] as const

export const HOME_TIME_ZONE = 'Asia/Seoul'
export const HOME_TIME_LABEL = 'KST · UTC+9'

export const CARD_SOCIALS: SocialIcon[] = ['github', 'telegram', 'email']
