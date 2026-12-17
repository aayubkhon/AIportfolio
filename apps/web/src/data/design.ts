// Visual constants that aren't CSS: shader tints, the home time zone, and
// which socials make it into the compact hero tile.
import type { SocialIcon } from '@/libs/types/portfolio.types'

export const SILK_COLORS = {
  dark: '#5a2616',
  light: '#f6c7ae',
} as const

export const HOME_TIME_ZONE = 'Asia/Seoul'
export const HOME_TIME_LABEL = 'KST · UTC+9'

export const BENTO_SOCIALS: SocialIcon[] = ['github', 'telegram', 'email']
