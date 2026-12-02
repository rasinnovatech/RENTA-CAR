import { describe, expect, it } from 'vitest'
import { bookingReference, displayPhone, normaliseCnic, normalisePhone } from '@/lib/pk'
import { daysBetween, quote } from '@/lib/pricing'

describe('pk helpers', () => {
  it('normalises CNIC', () => {
    expect(normaliseCnic('4210112345671')).toBe('42101-1234567-1')
    expect(normaliseCnic('42101-1234567-1')).toBe('42101-1234567-1')
    expect(normaliseCnic('123')).toBeNull()
  })
  it('normalises phones', () => {
    for (const raw of ['03001234567', '3001234567', '+92 300 1234567', '00923001234567'])
      expect(normalisePhone(raw)).toBe('+923001234567')
    expect(normalisePhone('0211234567')).toBeNull()
    expect(displayPhone('+923001234567')).toBe('0300 1234567')
  })
  it('makes references without look-alike characters', () => {
    expect(bookingReference(() => 0)).toBe('RG-222222')
    expect(bookingReference()).toMatch(/^RG-[2-9A-HJ-NP-Z]{6}$/)
  })
})

describe('quote', () => {
  const base = { selfDaily: 9500, driverDaily: 12000, deposit: 50000 }
  it('prices self-drive with deposit apart from total', () => {
    const q = quote({ ...base, kind: 'self', days: 3 })
    expect(q).toMatchObject({ total: 28500, advance: 7100, deposit: 50000, balanceAtPickup: 21400 })
  })
  it('applies the minimum advance and the cap', () => {
    expect(quote({ ...base, kind: 'driver', days: 1, driverDaily: 1500 }).advance).toBe(1500)
    expect(quote({ ...base, kind: 'driver', days: 1 }).advance).toBe(3000)
  })
  it('counts at least one day', () => {
    expect(daysBetween('2026-12-05', '2026-12-05')).toBe(1)
    expect(daysBetween('2026-12-05', '2026-12-08')).toBe(3)
    expect(daysBetween('bad', '2026-12-08')).toBe(1)
  })
})
