import type { ComponentProps } from 'react'
import { Link } from '@/i18n/navigation'

type Variant = 'primary' | 'secondary' | 'whatsapp' | 'onDark'

const VARIANT: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-hover',
  secondary: 'border border-brand text-brand hover:bg-mangrove-100',
  whatsapp: 'bg-whatsapp text-white hover:opacity-90',
  onDark: 'border border-white text-white hover:bg-white/10',
}

const BASE =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-5 py-2 text-body font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50'

export const buttonClass = (variant: Variant = 'primary') => `${BASE} ${VARIANT[variant]}`

type ButtonProps = ComponentProps<'button'> & { variant?: Variant }

export const Button = ({ variant = 'primary', className, ...props }: ButtonProps) => (
  <button className={`${buttonClass(variant)} ${className ?? ''}`} {...props} />
)

type LinkButtonProps = ComponentProps<typeof Link> & { variant?: Variant }

export const LinkButton = ({ variant = 'primary', className, ...props }: LinkButtonProps) => (
  <Link className={`${buttonClass(variant)} ${className ?? ''}`} {...props} />
)
