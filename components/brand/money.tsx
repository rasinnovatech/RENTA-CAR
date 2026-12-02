import { useLocale } from 'next-intl'
import { formatNumber } from '@/lib/format'

export const Money = ({ amount }: { amount: number }) => {
  const locale = useLocale()
  return locale === 'ur' ? (
    <span>
      <bdi>{formatNumber(amount)}</bdi> روپے
    </span>
  ) : (
    <span>
      <bdi>Rs {formatNumber(amount)}</bdi>
    </span>
  )
}
