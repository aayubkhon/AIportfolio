import { useEffect, useState } from 'react'

interface Props {
  timeZone: string
  className?: string
}

// Live clock for the bento. Rendered empty on the server so the static HTML
// never disagrees with the visitor's first paint.
export default function LocalClock({ timeZone, className }: Props) {
  const [time, setTime] = useState('--:--')

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
    })
    const tick = () => setTime(format.format(new Date()))
    const first = requestAnimationFrame(tick)
    const id = window.setInterval(tick, 15_000)
    return () => {
      cancelAnimationFrame(first)
      window.clearInterval(id)
    }
  }, [timeZone])

  return (
    <time className={className} suppressHydrationWarning>
      {time}
    </time>
  )
}
