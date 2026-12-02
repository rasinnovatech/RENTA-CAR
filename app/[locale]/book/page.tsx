import { setRequestLocale } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import { BookingForm } from '@/components/booking/booking-form'
import { PageShell } from '@/components/site/page-shell'
import { cars } from '@/lib/fleet-data'

type Defaults = { car?: string; type?: string; from?: string; to?: string; area?: string }

const Book = ({ defaults }: { defaults: Defaults }) => {
  const t = useTranslations('book')
  const bookable = cars.map(({ slug, name, selfDrive, selfDaily, driverDaily, deposit }) => ({
    slug,
    name,
    selfDrive,
    selfDaily,
    driverDaily,
    deposit,
  }))
  return (
    <PageShell>
      <div className="container-page py-12">
        <h1 className="mb-8 text-h1">{t('title')}</h1>
        <BookingForm cars={bookable} defaults={defaults} />
      </div>
    </PageShell>
  )
}

const BookPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<Defaults>
}) => {
  setRequestLocale((await params).locale)
  return <Book defaults={await searchParams} />
}

export default BookPage
