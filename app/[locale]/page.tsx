import Image from 'next/image'
import { setRequestLocale } from 'next-intl/server'
import { useLocale, useTranslations } from 'next-intl'
import { BookingTicket } from '@/components/brand/booking-ticket'
import { Money } from '@/components/brand/money'
import { RouteLine } from '@/components/brand/route-line'
import { CarCard } from '@/components/fleet/car-card'
import { PageShell } from '@/components/site/page-shell'
import { FaqList } from '@/components/site/faq-list'
import { Link } from '@/i18n/navigation'
import { cars } from '@/lib/fleet-data'
import { whatsappLink } from '@/lib/whatsapp'

const OCCASIONS = ['airport-transfer', 'wedding-cars', 'outstation', 'monthly'] as const

const Home = () => {
  const t = useTranslations('home')
  const hero = useTranslations('hero')
  const cta = useTranslations('cta')
  const common = useTranslations('common')
  const car = useTranslations('car')
  const services = useTranslations('services')
  const locale = useLocale()
  const isUr = locale === 'ur'
  const fleet = [cars[0], cars[2], cars[4], cars[5], cars[6], cars[9]].flatMap((car) =>
    car ? [car] : [],
  )
  const selfFrom = Math.min(...cars.flatMap((c) => (c.selfDaily ? [c.selfDaily] : [])))
  const driverFrom = Math.min(...cars.map((c) => c.driverDaily))

  return (
    <PageShell>
      <section className="grid lg:grid-cols-12">
        <div className="container-page flex flex-col gap-6 py-12 lg:col-span-7 lg:max-w-none lg:py-20 lg:ps-[max(24px,calc((100vw-1240px)/2+24px))] lg:pe-12">
          <p lang="ur" className="font-urdu-display text-tagline text-brand">
            آپ کا سفر، ہماری ذمہ داری
          </p>
          <RouteLine animate />
          <h1 className="max-w-[18ch] text-h1">{hero('title')}</h1>
          {isUr ? <p className="text-small text-muted">{hero('tagline')}</p> : null}
          <p className="text-lead text-muted">{hero('body')}</p>
          <BookingTicket />
        </div>
        <div className="relative order-first aspect-square bg-mangrove-100 sm:aspect-4/3 lg:order-none lg:col-span-5 lg:aspect-3/4 lg:max-h-200 lg:self-start">
          <Image
            src="/hero/herosection.jpeg"
            alt="A silver sedan parked beside a coastal road at sunset"
            fill
            priority
            quality={90}
            sizes="(min-width: 1024px) 800px, 100vw"
            className="hero-photo object-cover"
          />
        </div>
      </section>

      <section className="container-page mt-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="text-h2">{t('fleetTitle')}</h2>
          <Link
            href="/fleet"
            className="font-semibold text-brand-hover underline underline-offset-4"
          >
            {common('seeAll')}
          </Link>
        </div>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {fleet.map((car) => (
            <CarCard key={car.slug} car={car} />
          ))}
        </div>
      </section>

      <section className="container-page mt-32">
        <h2 className="mb-8 text-h2">{t('waysTitle')}</h2>
        <div className="grid divide-line border border-line bg-surface md:grid-cols-2 md:divide-x rtl:md:divide-x-reverse">
          {(
            [
              ['self', selfFrom],
              ['driver', driverFrom],
            ] as const
          ).map(([key, from]) => (
            <div key={key} className="flex flex-col gap-3 p-6">
              <h3 className="text-h3">{t(`${key}Title`)}</h3>
              <p>{t(`${key}Body`)}</p>
              <p className="text-small text-muted">{t(`${key}Need`)}</p>
              <p className="mt-2 text-small">
                {t('startingAt')}{' '}
                <span className="text-price">
                  <Money amount={from} />
                </span>{' '}
                {car('perDay')}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page mt-32">
        <h2 className="mb-8 text-h2">{t('occasionsTitle')}</h2>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-3">
          {OCCASIONS.map((slug, index) => (
            <li key={slug} className={`bg-surface ${index === 0 ? 'sm:col-span-3' : ''}`}>
              <Link href={`/services/${slug}`} className="flex min-h-24 flex-col gap-1 p-6">
                <span className="text-h3">{services(`${slug}.title`)}</span>
                <span className="text-muted">{services(`${slug}.short`)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-32">
        <h2 className="mb-6 text-h2">{t('stepsTitle')}</h2>
        <RouteLine />
        <ol className="mt-6 grid gap-6 md:grid-cols-4">
          {(['step1', 'step2', 'step3', 'step4'] as const).map((key, index) => (
            <li key={key} className="flex flex-col gap-2">
              <span className="text-price text-brass-600 tabular">{index + 1}</span>
              <p>{t(key)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page mt-32">
        <h2 className="mb-6 text-h2">{t('faqTitle')}</h2>
        <FaqList />
      </section>

      <section className="mt-32 bg-mangrove-900 py-16 text-white">
        <div className="container-page flex flex-col gap-4">
          <h2 className="text-h2">{t('closeTitle')}</h2>
          <p className="text-mangrove-100">{t('closeBody')}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappLink(cta('whatsappPrefill'))}
              className="inline-flex min-h-11 items-center rounded-sm bg-whatsapp px-5 font-semibold text-white"
            >
              {cta('whatsapp')}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

const HomePage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  setRequestLocale((await params).locale)
  return <Home />
}

export default HomePage
