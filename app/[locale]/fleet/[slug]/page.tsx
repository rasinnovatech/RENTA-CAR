import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { useLocale, useTranslations } from 'next-intl'
import { CarImage } from '@/components/brand/car-image'
import { Money } from '@/components/brand/money'
import { PlateTag } from '@/components/brand/plate-tag'
import { PriceLedger } from '@/components/brand/price-ledger'
import { CarCard } from '@/components/fleet/car-card'
import { PageShell } from '@/components/site/page-shell'
import { LinkButton } from '@/components/ui/button'
import { Soon } from '@/components/ui/soon'
import { cars, findCar, type Car } from '@/lib/fleet-data'
import { daysBetween, quote } from '@/lib/pricing'

type Query = { from?: string; to?: string; type?: string; area?: string }

export const generateStaticParams = () => cars.map((car) => ({ slug: car.slug }))

const Detail = ({ car, query }: { car: Car; query: Query }) => {
  const t = useTranslations('car')
  const ticket = useTranslations('ticket')
  const cat = useTranslations('category')
  const locale = useLocale()
  const kind = query.type === 'self' && car.selfDrive ? 'self' : 'driver'
  const days = query.from && query.to ? daysBetween(query.from, query.to) : 1
  const q = quote({
    kind,
    days,
    selfDaily: car.selfDaily,
    driverDaily: car.driverDaily,
    deposit: car.deposit,
  })
  const params = new URLSearchParams({
    car: car.slug,
    type: kind,
    ...(query.from ? { from: query.from } : {}),
    ...(query.to ? { to: query.to } : {}),
    ...(query.area ? { area: query.area } : {}),
  })
  const rows = [
    {
      label: (
        <>
          {kind === 'self' ? ticket('self') : ticket('driver')}:{' '}
          <bdi className="tabular">{q.days}</bdi> {t('days')}
        </>
      ),
      amount: q.total,
    },
  ]
  const specs: [string, string][] = [
    [t('seats'), String(car.seats)],
    [t('bags'), String(car.bags)],
    [t('transmission'), car.automatic ? t('automatic') : t('manual')],
    [t('fuel'), t(car.fuel)],
    [t('colour'), car.color[locale === 'ur' ? 'ur' : 'en']],
    ...(car.year ? ([[t('year'), String(car.year)]] as [string, string][]) : []),
  ]
  const priceList: [string, number | null][] = [
    [t('selfDaily'), car.selfDaily],
    [t('driverDaily'), car.driverDaily],
    [t('airport'), car.airport],
    [t('deposit'), car.deposit],
  ]
  const similar = cars.filter((c) => c.category === car.category && c.slug !== car.slug).slice(0, 3)

  return (
    <PageShell>
      <div className="container-page grid gap-10 py-12 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-7">
          <div className="overflow-hidden rounded-md">
            <CarImage car={car} sizes="(min-width: 1024px) 700px, 100vw" priority />
          </div>
          <section>
            <h2 className="mb-4 text-h3">{t('specs')}</h2>
            <dl className="divide-y divide-line border-y border-line">
              {specs.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-semibold">
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className="mb-4 text-h3">{t('prices')}</h2>
            <dl className="divide-y divide-line border-y border-line">
              {priceList.flatMap(([label, value]) =>
                value
                  ? [
                      <div key={label} className="flex justify-between gap-4 py-3">
                        <dt className="text-muted">{label}</dt>
                        <dd className="font-semibold">
                          <Money amount={value} />
                        </dd>
                      </div>,
                    ]
                  : [],
              )}
            </dl>
          </section>
          <section className="border border-dashed border-line p-6">
            <h2 className="mb-2 flex items-center gap-3 text-h3">
              {t('calendar')} <Soon />
            </h2>
            <p className="text-muted">{t('calendarNote')}</p>
          </section>
        </div>
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <h1 className="text-h1">
              <bdi>{car.name}</bdi>
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <PlateTag
                year={car.year}
                transmission={car.automatic ? t('autoShort') : t('manualShort')}
              />
              <span className="text-small text-muted">{cat(car.category)}</span>
            </div>
            <div className="mt-6 rounded-ticket border border-line bg-surface p-5">
              <h2 className="mb-4 text-h3">{t('yourTrip')}</h2>
              <PriceLedger rows={rows} totalLabel={t('total')} total={q.total} />
              <dl className="mt-4 flex flex-col gap-2 border-t border-dashed border-line pt-4 text-small">
                <div className="flex justify-between">
                  <dt>{t('advance')}</dt>
                  <dd className="font-semibold">
                    <Money amount={q.advance} />
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>{t('balance')}</dt>
                  <dd>
                    <Money amount={q.balanceAtPickup} />
                  </dd>
                </div>
                {q.deposit ? (
                  <div className="flex justify-between">
                    <dt>{t('depositNote')}</dt>
                    <dd>
                      <Money amount={q.deposit} />
                    </dd>
                  </div>
                ) : null}
              </dl>
              <LinkButton href={`/book?${params}`} className="mt-5 w-full">
                {useTranslations('cta')('bookCar')}
              </LinkButton>
            </div>
          </div>
        </aside>
      </div>
      {similar.length ? (
        <section className="container-page">
          <div className="grid gap-6 sm:grid-cols-3">
            {similar.map((c) => (
              <CarCard key={c.slug} car={c} />
            ))}
          </div>
        </section>
      ) : null}
    </PageShell>
  )
}

const CarPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string }>
  searchParams: Promise<Record<string, string | undefined>>
}) => {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const car = findCar(slug)
  if (!car) notFound()
  return <Detail car={car} query={await searchParams} />
}

export default CarPage
