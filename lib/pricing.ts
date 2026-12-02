export type TripKind = 'self' | 'driver'

export type QuoteInput = {
  kind: TripKind
  days: number
  selfDaily: number | null
  driverDaily: number
  deposit: number | null
}

export type Quote = {
  days: number
  unit: number
  total: number
  advance: number
  deposit: number
  balanceAtPickup: number
}

const MIN_ADVANCE = 2000
const ADVANCE_PERCENT = 0.25

const roundTo100 = (value: number) => Math.round(value / 100) * 100

export const quote = ({ kind, days, selfDaily, driverDaily, deposit }: QuoteInput): Quote => {
  const safeDays = Math.max(1, Math.floor(days))
  const unit = kind === 'self' && selfDaily !== null ? selfDaily : driverDaily
  const total = unit * safeDays
  const advance = Math.min(total, Math.max(MIN_ADVANCE, roundTo100(total * ADVANCE_PERCENT)))
  return {
    days: safeDays,
    unit,
    total,
    advance,
    deposit: kind === 'self' ? (deposit ?? 0) : 0,
    balanceAtPickup: total - advance,
  }
}

const DAY_MS = 24 * 60 * 60 * 1000

export const daysBetween = (from: string, to: string) => {
  const start = Date.parse(from)
  const end = Date.parse(to)
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return 1
  return Math.max(1, Math.round((end - start) / DAY_MS))
}
