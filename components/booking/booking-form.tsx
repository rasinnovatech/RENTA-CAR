'use client'

import { useTranslations } from 'next-intl'
import { useMemo, useState, type FormEvent } from 'react'
import { AjrakBorder } from '@/components/brand/ajrak-border'
import { Money } from '@/components/brand/money'
import { PriceLedger } from '@/components/brand/price-ledger'
import { Button } from '@/components/ui/button'
import { describedBy, Field, Input, Select } from '@/components/ui/field'
import { Soon } from '@/components/ui/soon'
import { Link } from '@/i18n/navigation'
import { bookingReference, normaliseCnic, normalisePhone } from '@/lib/pk'
import { daysBetween, quote, type TripKind } from '@/lib/pricing'
import { whatsappLink } from '@/lib/whatsapp'

export type BookableCar = {
  slug: string
  name: string
  selfDrive: boolean
  selfDaily: number | null
  driverDaily: number
  deposit: number | null
}
type Defaults = { car?: string; type?: string; from?: string; to?: string; area?: string }
type Errors = Partial<
  Record<'name' | 'phone' | 'cnic' | 'age' | 'address' | 'terms' | 'type', string>
>

const AREAS = ['airport', 'clifton', 'dha', 'gulshan', 'pechs', 'other'] as const
const today = () => new Date().toISOString().slice(0, 10)

export const BookingForm = ({ cars, defaults }: { cars: BookableCar[]; defaults: Defaults }) => {
  const t = useTranslations('book')
  const areas = useTranslations('areas')
  const common = useTranslations('common')
  const carT = useTranslations('car')
  const [slug, setSlug] = useState(
    cars.find((c) => c.slug === defaults.car)?.slug ?? cars[0]?.slug ?? '',
  )
  const [kind, setKind] = useState<TripKind>(defaults.type === 'self' ? 'self' : 'driver')
  const [from, setFrom] = useState(defaults.from ?? today())
  const [to, setTo] = useState(defaults.to ?? today())
  const [errors, setErrors] = useState<Errors>({})
  const [reference, setReference] = useState<string | null>(null)

  const car = cars.find((c) => c.slug === slug)
  const q = useMemo(
    () =>
      car
        ? quote({
            kind: kind === 'self' && car.selfDrive ? 'self' : 'driver',
            days: daysBetween(from, to),
            selfDaily: car.selfDaily,
            driverDaily: car.driverDaily,
            deposit: car.deposit,
          })
        : null,
    [car, kind, from, to],
  )

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next: Errors = {}
    if (String(data.get('name') ?? '').trim().length < 3) next.name = t('errName')
    if (!normalisePhone(String(data.get('phone') ?? ''))) next.phone = t('errPhone')
    if (!normaliseCnic(String(data.get('cnic') ?? ''))) next.cnic = t('errCnic')
    if (String(data.get('address') ?? '').trim().length < 5) next.address = t('errAddress')
    if (kind === 'self' && !car?.selfDrive) next.type = t('errSelf')
    if (kind === 'self' && !data.get('age')) next.age = t('errAge')
    if (!data.get('terms')) next.terms = t('errTerms')
    setErrors(next)
    if (Object.keys(next).length === 0) setReference(bookingReference())
    else document.getElementById(`b-${Object.keys(next)[0]}`)?.focus()
  }

  if (reference && car && q) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 border border-line bg-surface text-center">
        <div className="w-full">
          <AjrakBorder />
        </div>
        <div className="flex flex-col items-center gap-4 p-8">
          <h2 className="text-h2">
            {t('doneTitle')} <bdi className="tabular">{reference}</bdi>
          </h2>
          <p>{t('doneBody')}</p>
          <p className="text-small text-muted">{common('demoNote')}</p>
          <a
            href={whatsappLink(`${reference} ${car.name}`)}
            className="inline-flex min-h-11 items-center rounded-sm bg-whatsapp px-5 font-semibold text-white"
          >
            {t('confirmWhatsapp')}
          </a>
          <Button variant="secondary" type="button" onClick={() => setReference(null)}>
            {t('another')}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-12">
      <div className="flex flex-col gap-8 lg:col-span-7">
        <p className="border-s-4 border-info bg-surface p-3 text-small text-info">
          {common('demoNote')}
        </p>
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <Field label={t('car')} id="b-car">
            <Select id="b-car" value={slug} onChange={(e) => setSlug(e.target.value)}>
              {cars.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label={t('tripType')} id="b-type" error={errors.type}>
            <Select
              id="b-type"
              value={kind}
              onChange={(e) => setKind(e.target.value === 'self' ? 'self' : 'driver')}
              aria-describedby={describedBy('b-type', errors.type)}
            >
              <option value="self">{t('self')}</option>
              <option value="driver">{t('driver')}</option>
            </Select>
          </Field>
          <Field label={t('pickup')} id="b-from">
            <Input
              id="b-from"
              type="date"
              min={today()}
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </Field>
          <Field label={t('return')} id="b-to">
            <Input
              id="b-to"
              type="date"
              min={from}
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </Field>
          <Field label={t('area')} id="b-area">
            <Select id="b-area" name="area" defaultValue={defaults.area ?? 'clifton'}>
              {AREAS.map((a) => (
                <option key={a} value={a}>
                  {areas(a)}
                </option>
              ))}
            </Select>
          </Field>
          <Field label={t('address')} id="b-address" error={errors.address}>
            <Input
              id="b-address"
              name="address"
              aria-describedby={describedBy('b-address', errors.address)}
              aria-invalid={Boolean(errors.address)}
            />
          </Field>
        </fieldset>
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 text-h3">{t('details')}</legend>
          <Field label={t('name')} id="b-name" error={errors.name}>
            <Input
              id="b-name"
              name="name"
              autoComplete="name"
              aria-describedby={describedBy('b-name', errors.name)}
              aria-invalid={Boolean(errors.name)}
            />
          </Field>
          <Field label={t('phone')} id="b-phone" error={errors.phone}>
            <Input
              id="b-phone"
              name="phone"
              type="tel"
              dir="ltr"
              autoComplete="tel"
              aria-describedby={describedBy('b-phone', errors.phone)}
              aria-invalid={Boolean(errors.phone)}
            />
          </Field>
          <Field label={t('cnic')} id="b-cnic" error={errors.cnic} hint={t('cnicHint')}>
            <Input
              id="b-cnic"
              name="cnic"
              inputMode="numeric"
              dir="ltr"
              aria-describedby={describedBy('b-cnic', errors.cnic, t('cnicHint'))}
              aria-invalid={Boolean(errors.cnic)}
            />
          </Field>
          {kind === 'self' ? (
            <label className="flex items-start gap-3 sm:col-span-2" htmlFor="b-age">
              <input
                id="b-age"
                name="age"
                type="checkbox"
                className="mt-2 size-5 accent-mangrove-900"
                aria-describedby={describedBy('b-age', errors.age)}
              />
              <span>
                {t('age')}
                {errors.age ? (
                  <span id="b-age-error" className="block text-small text-danger">
                    {errors.age}
                  </span>
                ) : null}
              </span>
            </label>
          ) : null}
        </fieldset>
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-2 text-h3">{t('documents')}</legend>
          <p className="flex items-center gap-3 text-muted">
            {t('documentsNote')} <Soon />
          </p>
        </fieldset>
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-2 text-h3">{t('payment')}</legend>
          {(['jazzcash', 'easypaisa'] as const).map((m) => (
            <label key={m} className="flex min-h-11 items-center gap-3 text-muted">
              <input type="radio" name="pay" disabled className="size-5" />
              {t(m)} <Soon />
            </label>
          ))}
          <label className="flex min-h-11 items-center gap-3">
            <input type="radio" name="pay" defaultChecked className="size-5 accent-mangrove-900" />
            {t('cash')}
          </label>
        </fieldset>
        <label className="flex items-start gap-3" htmlFor="b-terms">
          <input
            id="b-terms"
            name="terms"
            type="checkbox"
            className="mt-2 size-5 accent-mangrove-900"
            aria-describedby={describedBy('b-terms', errors.terms)}
          />
          <span>
            <Link href="/policies/rental-terms" className="underline underline-offset-4">
              {t('terms')}
            </Link>
            {errors.terms ? (
              <span id="b-terms-error" className="block text-small text-danger">
                {errors.terms}
              </span>
            ) : null}
          </span>
        </label>
      </div>
      <aside className="lg:col-span-5">
        <div className="rounded-ticket border border-line bg-surface p-5 lg:sticky lg:top-24">
          <h2 className="mb-1 text-h3">{t('ledger')}</h2>
          <p className="mb-4 text-small text-muted">
            <bdi>{car?.name}</bdi>
          </p>
          {q ? (
            <>
              <PriceLedger
                rows={[{ label: <bdi className="tabular">{q.days}</bdi>, amount: q.total }]}
                totalLabel={t('ledger')}
                total={q.total}
              />
              <p className="mt-3 flex justify-between text-small">
                <span>{carT('advance')}</span>
                <Money amount={q.advance} />
              </p>
            </>
          ) : null}
          <Button type="submit" className="mt-5 w-full">
            {t('submit')}
          </Button>
        </div>
      </aside>
    </form>
  )
}
