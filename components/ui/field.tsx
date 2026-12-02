import type { ComponentProps, ReactNode } from 'react'

const CONTROL =
  'min-h-11 w-full rounded-sm border border-line bg-surface px-3 py-2 text-body text-text'

type FieldProps = { label: string; id: string; error?: string; hint?: string; children: ReactNode }

export const Field = ({ label, id, error, hint, children }: FieldProps) => (
  <div className="flex flex-col gap-1">
    <label htmlFor={id} className="text-small font-semibold">
      {label}
    </label>
    {children}
    {hint && !error ? (
      <p id={`${id}-hint`} className="text-small text-muted">
        {hint}
      </p>
    ) : null}
    {error ? (
      <p id={`${id}-error`} className="text-small text-danger">
        {error}
      </p>
    ) : null}
  </div>
)

export const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined

export const Input = (props: ComponentProps<'input'>) => <input className={CONTROL} {...props} />
export const Select = (props: ComponentProps<'select'>) => <select className={CONTROL} {...props} />
export const Textarea = (props: ComponentProps<'textarea'>) => (
  <textarea className={`${CONTROL} min-h-32`} {...props} />
)
