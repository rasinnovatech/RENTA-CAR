import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'ur'],
  defaultLocale: 'en',
  localePrefix: 'always',
})

export type Locale = (typeof routing.locales)[number]

export const isLocale = (value: string): value is Locale =>
  (routing.locales as readonly string[]).includes(value)

export const localeDirection = (locale: Locale): 'ltr' | 'rtl' => (locale === 'ur' ? 'rtl' : 'ltr')
