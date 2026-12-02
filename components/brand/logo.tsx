import { useLocale } from 'next-intl'

type LogoProps = { tone?: 'light' | 'dark' }

// Monoline reh on a 48 grid: a pick-up dot, then one stroke that sweeps round a bend like a road.
export const LogoMark = ({ size = 28, className }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="35" cy="10" r="3.5" fill="currentColor" />
    <path
      d="M33 20c0 12-6 20-17 21-4 .3-7-1-8-3"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="butt"
      strokeLinejoin="round"
    />
  </svg>
)

export const Logo = ({ tone = 'dark' }: LogoProps) => {
  const locale = useLocale()
  const mark = tone === 'dark' ? 'text-mangrove-900' : 'text-brass-600'
  const word = tone === 'dark' ? 'text-mangrove-900' : 'text-white'
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark className={mark} />
      {locale === 'ur' ? (
        <span className={`font-urdu-display text-h3 leading-none ${word}`}>راہگزر</span>
      ) : (
        <span className={`text-h3 leading-none font-bold tracking-tight ${word}`}>rahguzar</span>
      )}
    </span>
  )
}
