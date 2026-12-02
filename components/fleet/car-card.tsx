import { useTranslations } from 'next-intl'
import { Armchair, Gear, Suitcase } from '@phosphor-icons/react/dist/ssr'
import { Link } from '@/i18n/navigation'
import { CarImage } from '@/components/brand/car-image'
import { Money } from '@/components/brand/money'
import { PlateTag } from '@/components/brand/plate-tag'
import { startingPrice, type Car } from '@/lib/fleet-data'

type CarCardProps = { car: Car; query?: string; total?: number }

export const CarCard = ({ car, query = '', total }: CarCardProps) => {
  const t = useTranslations('car')
  const cat = useTranslations('category')
  return (
    <article className="flex flex-col gap-3">
      <Link href={`/fleet/${car.slug}${query}`} className="block overflow-hidden rounded-md">
        <CarImage car={car} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" />
      </Link>
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-h3">
          <bdi>{car.name}</bdi>
        </h3>
        <PlateTag
          year={car.year}
          transmission={car.automatic ? t('autoShort') : t('manualShort')}
        />
      </div>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-muted">
        <li className="flex items-center gap-1">
          <Armchair size={16} aria-hidden="true" />
          <bdi>{car.seats}</bdi> {t('seats')}
        </li>
        <li className="flex items-center gap-1">
          <Suitcase size={16} aria-hidden="true" />
          <bdi>{car.bags}</bdi> {t('bags')}
        </li>
        <li className="flex items-center gap-1">
          <Gear size={16} aria-hidden="true" />
          {cat(car.category)}
        </li>
      </ul>
      <div className="flex items-end justify-between gap-3">
        <p className="text-small text-muted">
          {total !== undefined ? t('forDates') : t('from')}{' '}
          <span className="text-body font-semibold text-text">
            <Money amount={total ?? startingPrice(car)} />
          </span>
          {total === undefined ? <span> {t('perDay')}</span> : null}
        </p>
        {!car.selfDrive ? (
          <span className="rounded-xs bg-brass-200 px-2 text-micro font-semibold">
            {t('driverOnly')}
          </span>
        ) : null}
      </div>
    </article>
  )
}
