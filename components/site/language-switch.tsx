'use client'

import { useLocale } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import { Link, usePathname } from '@/i18n/navigation'

export const LanguageSwitch = () => {
  const locale = useLocale()
  const pathname = usePathname()
  const query = useSearchParams().toString()
  const target = locale === 'ur' ? 'en' : 'ur'
  return (
    <Link
      href={query ? `${pathname}?${query}` : pathname}
      locale={target}
      lang={target}
      className="inline-flex min-h-11 items-center px-3 text-small font-semibold text-white"
    >
      {target === 'ur' ? 'اردو' : 'English'}
    </Link>
  )
}
