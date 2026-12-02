import type { Locale } from '@/i18n/routing'

const number = new Intl.NumberFormat('en-PK')

export const formatNumber = (value: number) => number.format(value)

// Rs 12,500 in English, 12,500 روپے in Urdu; digits stay Western in both.
export const formatPKR = (amount: number, locale: Locale) =>
  locale === 'ur' ? `${formatNumber(amount)} روپے` : `Rs ${formatNumber(amount)}`
