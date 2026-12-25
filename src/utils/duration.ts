import type { Experience } from '../types/portfolio'

type Span = Pick<Experience, 'start' | 'end'>

const monthLabel = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

/** 'YYYY-MM' (or today when omitted) → absolute month index. */
function monthIndex(month?: string): number {
  if (!month) {
    const now = new Date()
    return now.getFullYear() * 12 + now.getMonth()
  }
  const [year, m] = month.split('-').map(Number)
  return year * 12 + m - 1
}

/** Inclusive month count, so Oct 2023 – Jun 2024 is 9 months. */
export function monthsIn({ start, end }: Span): number {
  return Math.max(0, monthIndex(end) - monthIndex(start) + 1)
}

/** Total across jobs, counting overlapping months once. */
export function totalMonths(jobs: Span[]): number {
  const months = new Set<number>()
  for (const { start, end } of jobs) {
    for (let m = monthIndex(start); m <= monthIndex(end); m++) months.add(m)
  }
  return months.size
}

/** Years to one decimal, rounded down so it never overstates: 39 months → "3.2 yrs". */
export function formatDuration(months: number): string {
  const years = Math.floor((months / 12) * 10) / 10
  return `${years} yr${years === 1 ? '' : 's'}`
}

export function formatPeriod({ start, end }: Span): string {
  const [from, to] = [start, end].map((month) => month && monthLabel.format(new Date(`${month}-01T00:00:00Z`)))
  return `${from} – ${to || 'Present'}`
}
