import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { AjrakBorder } from '@/components/brand/ajrak-border'
import { Logo } from '@/components/brand/logo'

export const Footer = () => {
  const t = useTranslations('footer')
  const n = useTranslations('nav')
  const links = [
    ['fleet', '/fleet'],
    ['about', '/about'],
    ['contact', '/contact'],
    ['feedback', '/feedback'],
  ] as const
  return (
    <footer className="mt-24 bg-mangrove-900 text-white">
      <AjrakBorder />
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <Logo tone="light" />
          <p className="text-small text-mangrove-100">{t('about')}</p>
        </div>
        <nav aria-label={t('links')} className="flex flex-col">
          {links.map(([key, href]) => (
            <Link key={key} href={href} className="flex min-h-11 items-center text-small">
              {n(key)}
            </Link>
          ))}
          <Link href="/policies/rental-terms" className="flex min-h-11 items-center text-small">
            {t('terms')}
          </Link>
          <Link href="/policies/privacy" className="flex min-h-11 items-center text-small">
            {t('privacy')}
          </Link>
        </nav>
        <p className="text-small text-mangrove-100">{t('city')}</p>
      </div>
      <p className="container-page max-w-none border-t border-mangrove-700 py-4 text-small text-mangrove-100">
        {t('copyright')}
      </p>
    </footer>
  )
}
