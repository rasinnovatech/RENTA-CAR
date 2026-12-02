import { setRequestLocale } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import { BookingTicket } from '@/components/brand/booking-ticket'
import { CarCard } from '@/components/fleet/car-card'
import { PageShell } from '@/components/site/page-shell'
import { Button } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { cars, startingPrice, type Car } from '@/lib/fleet-data'
import { daysBetween, quote } from '@/lib/pricing'

type Query = Record<string, string | undefined>
const CATEGORIES = ['hatchback', 'sedan', 'suv', 'van', 'coaster', 'pickup', 'convertible'] as const

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)

const apply = (query: Query): Car[] => {
  const list = cars.filter((car) => {
    if (query.type === 'self' && !car.selfDrive) return false
    if (query.category && car.category !== query.category) return false
    if (query.seats && car.seats < Number(query.seats)) return false
    return true
  })
  const price = (car: Car) => startingPrice(car)
  if (query.sort === 'desc') return [...list].sort((a, b) => price(b) - price(a))
  if (query.sort === 'seats') return [...list].sort((a, b) => b.seats - a.seats)
  return [...list].sort((a, b) => price(a) - price(b))
}

const chip = (active: boolean) =>
  `inline-flex min-h-11 items-center whitespace-nowrap rounded-pill border px-4 text-small font-semibold ${active ? 'border-brand bg-brand text-white' : 'border-line bg-surface'}`

const Fleet = ({ query }: { query: Query }) => {
  const t = useTranslations('fleet')
  const cat = useTranslations('category')
  const ticket = useTranslations('ticket')
  const href = (patch: Query) => {
    const next = { ...query, ...patch }
    const params = new URLSearchParams(
      Object.entries(next).flatMap(([k, v]) => (v ? [[k, v]] : [])),
    )
    return `/fleet${params.size ? `?${params}` : ''}`
  }
  const list = apply(query)
  const hasDates = Boolean(query.from && query.to)
  const days = hasDates ? daysBetween(query.from ?? '', query.to ?? '') : 0
  const carryOver = new URLSearchParams(
    Object.entries(query).flatMap(([k, v]) =>
      v && ['from', 'to', 'type', 'area'].includes(k) ? [[k, v]] : [],
    ),
  )
  const carQuery = carryOver.size ? `?${carryOver}` : ''

  const groups = [
    {
      label: t('tripType'),
      items: [
        ['type', undefined, t('all')],
        ['type', 'self', ticket('self')],
        ['type', 'driver', ticket('driver')],
      ],
    },
    {
      label: t('category'),
      items: [
        ['category', undefined, t('all')],
        ...CATEGORIES.map((c) => ['category', c, cat(c)] as const),
      ],
    },
    {
      label: t('seats'),
      items: [
        ['seats', undefined, t('all')],
        ['seats', '5', '5'],
        ['seats', '7', t('seats7')],
        ['seats', '12', t('seats12')],
      ],
    },
    {
      label: t('sort'),
      items: [
        ['sort', undefined, t('sortAsc')],
        ['sort', 'desc', t('sortDesc')],
        ['sort', 'seats', t('sortSeats')],
      ],
    },
  ] as const

  return (
    <PageShell>
      <div className="container-page py-12">
        <h1 className="text-h1">{t('title')}</h1>
        <p className="mt-2 text-lead text-muted">{t('intro')}</p>
        <div className="mt-8">
          <BookingTicket
            defaults={{ from: query.from, to: query.to, type: query.type, area: query.area }}
          />
        </div>
        <div className="mt-10 flex flex-col gap-4">
          {groups.map((group) => (
            <div key={group.label} className="flex items-center gap-3 overflow-x-auto">
              <span className="shrink-0 text-small font-semibold">{group.label}</span>
              {group.items.map(([key, value, label]) => (
                <Link
                  key={`${key}${value}`}
                  href={href({ [key]: value })}
                  className={chip((query[key] ?? undefined) === value)}
                  scroll={false}
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        {list.length === 0 ? (
          <div className="mt-12 flex flex-col items-center gap-4 border border-line bg-surface p-10 text-center">
            <p>{t('empty')}</p>
            <Link href="/fleet">
              <Button variant="secondary" type="button">
                {t('clear')}
              </Button>
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((car) => {
              const kind = query.type === 'self' && car.selfDrive ? 'self' : 'driver'
              const total = hasDates
                ? quote({
                    kind,
                    days,
                    selfDaily: car.selfDaily,
                    driverDaily: car.driverDaily,
                    deposit: car.deposit,
                  }).total
                : undefined
              return <CarCard key={car.slug} car={car} query={carQuery} total={total} />
            })}
          </div>
        )}
      </div>
    </PageShell>
  )
}

const FleetPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) => {
  setRequestLocale((await params).locale)
  const raw = await searchParams
  const query: Query = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, first(v)]))
  return <Fleet query={query} />
}

export default FleetPage
