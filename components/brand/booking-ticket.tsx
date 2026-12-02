'use client'

import { useTranslations } from 'next-intl'
import { useState, type FormEvent } from 'react'
import { useRouter } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { Field, Input, Select } from '@/components/ui/field'

export type TicketDefaults = { from?: string; to?: string; type?: string; area?: string }

const AREAS = ['airport', 'clifton', 'dha', 'gulshan', 'pechs', 'other'] as const
const today = () => new Date().toISOString().slice(0, 10)

export const BookingTicket = ({
  defaults = {},
  target = '/fleet',
}: {
  defaults?: TicketDefaults
  target?: '/fleet' | '/book'
}) => {
  const t = useTranslations('ticket')
  const areas = useTranslations('areas')
  const router = useRouter()
  const [error, setError] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const from = String(data.get('from') ?? '')
    const to = String(data.get('to') ?? '')
    if (to < from) return setError(t('dateError'))
    setError('')
    const params = new URLSearchParams({
      from,
      to,
      type: String(data.get('type')),
      area: String(data.get('area')),
    })
    router.push(`${target}?${params.toString()}`)
  }

  return (
    <form onSubmit={submit} noValidate className="settle w-full max-w-xl">
      <div className="ticket-top grid gap-4 rounded-t-ticket bg-surface p-5 sm:grid-cols-2">
        <Field label={t('pickup')} id="t-from">
          <Input
            id="t-from"
            name="from"
            type="date"
            min={today()}
            defaultValue={defaults.from ?? today()}
            required
          />
        </Field>
        <Field label={t('return')} id="t-to" error={error}>
          <Input
            id="t-to"
            name="to"
            type="date"
            min={today()}
            defaultValue={defaults.to ?? today()}
            required
            aria-describedby={error ? 't-to-error' : undefined}
          />
        </Field>
      </div>
      <div className="border-t border-dashed border-line" aria-hidden="true" />
      <div className="ticket-bottom grid gap-4 rounded-b-ticket bg-surface p-5 sm:grid-cols-2">
        <Field label={t('tripType')} id="t-type">
          <Select id="t-type" name="type" defaultValue={defaults.type ?? 'driver'}>
            <option value="self">{t('self')}</option>
            <option value="driver">{t('driver')}</option>
          </Select>
        </Field>
        <Field label={t('location')} id="t-area">
          <Select id="t-area" name="area" defaultValue={defaults.area ?? 'clifton'}>
            {AREAS.map((area) => (
              <option key={area} value={area}>
                {areas(area)}
              </option>
            ))}
          </Select>
        </Field>
        <Button type="submit" className="sm:col-span-2">
          {t('cta')}
        </Button>
      </div>
    </form>
  )
}
