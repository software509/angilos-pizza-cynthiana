import { HOURS, site } from '../config/site'

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const

/**
 * The current day-of-week and minutes-past-midnight *at the shop*, so the
 * open/closed badge is right whether the visitor is in Cynthiana or Sydney.
 */
export function shopNow(now: Date = new Date()): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: site.timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now)

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '0'

  const weekday = get('weekday')
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(weekday)

  // Intl renders midnight as "24" in some locales/engines.
  const hour = Number(get('hour')) % 24
  const minute = Number(get('minute'))

  return { day: day === -1 ? now.getDay() : day, minutes: hour * 60 + minute }
}

export function formatTime(minutes: number): string {
  const h24 = Math.floor(minutes / 60)
  const m = minutes % 60
  const suffix = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`
}

export interface ShopStatus {
  isOpen: boolean
  /** Short badge text, e.g. "Open now". */
  label: string
  /** Supporting line, e.g. "Closes at 9:00 PM". */
  detail: string
}

export function getStatus(now: Date = new Date()): ShopStatus {
  const { day, minutes } = shopNow(now)
  const today = HOURS[day]

  if (today?.open !== null && today?.close != null && today.open != null) {
    if (minutes < today.open) {
      return {
        isOpen: false,
        label: 'Closed',
        detail: `Opens today at ${formatTime(today.open)}`,
      }
    }
    if (minutes < today.close) {
      return {
        isOpen: true,
        label: 'Open now',
        detail: `Closes at ${formatTime(today.close)}`,
      }
    }
  }

  // Closed for the rest of today — find the next day we're open.
  for (let i = 1; i <= 7; i++) {
    const nextDay = (day + i) % 7
    const next = HOURS[nextDay]
    if (next?.open != null) {
      const when = i === 1 ? 'tomorrow' : DAY_NAMES[nextDay]
      return {
        isOpen: false,
        label: 'Closed',
        detail: `Opens ${when} at ${formatTime(next.open)}`,
      }
    }
  }

  return { isOpen: false, label: 'Closed', detail: 'Please call for hours' }
}

/** The day name at the shop right now — used to highlight today's special. */
export function todayName(now: Date = new Date()): string {
  return DAY_NAMES[shopNow(now).day] ?? ''
}

export function todayIndex(now: Date = new Date()): number {
  return shopNow(now).day
}
