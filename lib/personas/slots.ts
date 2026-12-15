import type { SlotDay } from '@/components/modules/booking-slots'

const HOURS: [string, number, number][] = [
  ['Morning', 9, 30],
  ['Midday', 12, 30],
  ['Late afternoon', 16, 30],
]

/**
 * Today and the next two working days, three slots each, labelled in the
 * reader's local time. Slots already passed today are dropped and the day
 * rolls forward so there are always three days. Prototype only.
 */
export function localSlotDays(now = new Date()): { days: SlotDay[]; zone: string } {
  const dayFmt = new Intl.DateTimeFormat(undefined, { weekday: 'short', day: 'numeric', month: 'short' })
  const timeFmt = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' })
  const zone = new Intl.DateTimeFormat(undefined, { timeZoneName: 'short' }).formatToParts(now).find((p) => p.type === 'timeZoneName')?.value ?? ''

  const days: SlotDay[] = []
  const cursor = new Date(now)
  cursor.setHours(0, 0, 0, 0)
  while (days.length < 3) {
    const dow = cursor.getDay()
    if (dow !== 0 && dow !== 6) {
      const times = HOURS.map(([label, h, m]) => {
        const t = new Date(cursor)
        t.setHours(h, m, 0, 0)
        return { label, t }
      })
        .filter(({ t }) => t.getTime() > now.getTime() + 30 * 60 * 1000)
        .map(({ label, t }) => `${label}, ${timeFmt.format(t)}`)
      if (times.length) {
        const isToday = cursor.toDateString() === now.toDateString()
        days.push({ day: isToday ? `Today, ${dayFmt.format(cursor)}` : dayFmt.format(cursor), times })
      }
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  return { days, zone }
}
