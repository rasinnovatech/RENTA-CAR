import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import { PageShell } from '@/components/site/page-shell'
import { LinkButton } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'

const SLUGS = [
  'airport-transfer',
  'wedding-cars',
  'with-driver',
  'self-drive',
  'outstation',
  'monthly',
] as const
type Slug = (typeof SLUGS)[number]

export const generateStaticParams = () => SLUGS.map((service) => ({ service }))

const Service = ({ slug }: { slug: Slug }) => {
  const t = useTranslations('services')
  const points = t.raw(`${slug}.points`) as string[]
  const type = slug === 'self-drive' ? 'self' : 'driver'
  return (
    <PageShell>
      <div className="container-page grid gap-10 py-12 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-8">
          <h1 className="text-h1">{t(`${slug}.title`)}</h1>
          <p className="text-lead">{t(`${slug}.lead`)}</p>
          <h2 className="text-h3">{t('includes')}</h2>
          <ul className="flex list-disc flex-col gap-2 ps-6">
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <div>
            <LinkButton href={`/book?type=${type}`}>{t('bookNow')}</LinkButton>
          </div>
        </div>
        <nav aria-label={t('otherServices')} className="lg:col-span-4">
          <h2 className="mb-2 text-h3">{t('otherServices')}</h2>
          {SLUGS.filter((s) => s !== slug).map((s) => (
            <Link
              key={s}
              href={`/services/${s}`}
              className="flex min-h-11 items-center border-b border-line font-semibold"
            >
              {t(`${s}.title`)}
            </Link>
          ))}
        </nav>
      </div>
    </PageShell>
  )
}

const ServicePage = async ({
  params,
}: {
  params: Promise<{ locale: string; service: string }>
}) => {
  const { locale, service } = await params
  setRequestLocale(locale)
  const slug = SLUGS.find((s) => s === service)
  if (!slug) notFound()
  return <Service slug={slug} />
}

export default ServicePage
