import { useTranslations } from 'next-intl'
import { Suspense } from 'react'
import { Link } from '@/i18n/navigation'
import { Logo } from '@/components/brand/logo'
import { LinkButton } from '@/components/ui/button'
import { LanguageSwitch } from './language-switch'

const NAV = [
  ['fleet', '/fleet'],
  ['services', '/services/with-driver'],
  ['about', '/about'],
  ['contact', '/contact'],
  ['feedback', '/feedback'],
] as const

export const Header = () => {
  const t = useTranslations('nav')
  return (
    <header className="sticky top-0 z-20 bg-mangrove-900 text-white">
      <div className="container-page flex min-h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Rahguzar">
          <Logo tone="light" />
        </Link>
        <nav aria-label={t('label')} className="hidden items-center gap-6 lg:flex">
          {NAV.map(([key, href]) => (
            <Link
              key={key}
              href={href}
              className="py-2 text-small font-semibold hover:text-brass-200"
            >
              {t(key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Suspense fallback={null}>
            <LanguageSwitch />
          </Suspense>
          <div className="hidden sm:block">
            <LinkButton href="/book" variant="onDark">
              {t('book')}
            </LinkButton>
          </div>
          <details className="group relative lg:hidden">
            <summary className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center text-small font-semibold">
              {t('menu')}
            </summary>
            <div className="absolute end-0 top-full mt-2 flex w-64 flex-col rounded-md bg-surface p-2 text-text shadow-float">
              {NAV.map(([key, href]) => (
                <Link
                  key={key}
                  href={href}
                  className="flex min-h-11 items-center px-3 font-semibold"
                >
                  {t(key)}
                </Link>
              ))}
              <LinkButton href="/book" className="mt-2">
                {t('book')}
              </LinkButton>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
