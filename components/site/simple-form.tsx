'use client'

import { useTranslations } from 'next-intl'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { describedBy, Field, Input, Textarea } from '@/components/ui/field'
import { normalisePhone } from '@/lib/pk'

type Kind = 'contact' | 'feedback'
type Errors = Partial<Record<'name' | 'phone' | 'text' | 'rating', string>>

export const SimpleForm = ({ kind }: { kind: Kind }) => {
  const c = useTranslations('contact')
  const f = useTranslations('feedback')
  const b = useTranslations('book')
  const common = useTranslations('common')
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [rating, setRating] = useState(0)
  const labels = f.raw('ratingLabels') as string[]
  const minLength = kind === 'feedback' ? 20 : 5

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next: Errors = {}
    if (String(data.get('name') ?? '').trim().length < 2) next.name = c('errName')
    if (!normalisePhone(String(data.get('phone') ?? ''))) next.phone = c('errPhone')
    if (String(data.get('text') ?? '').trim().length < minLength)
      next.text = kind === 'feedback' ? f('errReview') : c('errMessage')
    if (kind === 'feedback' && rating === 0) next.rating = f('errRating')
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  if (sent)
    return (
      <p role="status" className="border-s-4 border-success bg-surface p-4">
        {kind === 'feedback' ? f('sent') : c('sent')}
      </p>
    )

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <p className="text-small text-muted">{common('demoNote')}</p>
      <Field label={c('name')} id="s-name" error={errors.name}>
        <Input
          id="s-name"
          name="name"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describedBy('s-name', errors.name)}
        />
      </Field>
      <Field label={b('phone')} id="s-phone" error={errors.phone}>
        <Input
          id="s-phone"
          name="phone"
          type="tel"
          dir="ltr"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={describedBy('s-phone', errors.phone)}
        />
      </Field>
      {kind === 'feedback' ? (
        <fieldset className="flex flex-col gap-2">
          <legend className="text-small font-semibold">{f('rating')}</legend>
          <div className="flex flex-wrap gap-2">
            {labels.map((label, index) => (
              <label
                key={label}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-sm border px-3 text-small ${rating === index + 1 ? 'border-brand bg-mangrove-100 font-semibold' : 'border-line bg-surface'}`}
              >
                <input
                  type="radio"
                  name="rating"
                  className="sr-only"
                  onChange={() => setRating(index + 1)}
                />
                <bdi className="tabular">{index + 1}</bdi> {label}
              </label>
            ))}
          </div>
          {errors.rating ? <p className="text-small text-danger">{errors.rating}</p> : null}
        </fieldset>
      ) : null}
      <Field
        label={kind === 'feedback' ? f('review') : c('message')}
        id="s-text"
        error={errors.text}
      >
        <Textarea
          id="s-text"
          name="text"
          aria-invalid={Boolean(errors.text)}
          aria-describedby={describedBy('s-text', errors.text)}
        />
      </Field>
      {kind === 'feedback' ? (
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consent" className="mt-2 size-5 accent-mangrove-900" />
          {f('consent')}
        </label>
      ) : null}
      <Button type="submit">{kind === 'feedback' ? f('send') : c('send')}</Button>
    </form>
  )
}
