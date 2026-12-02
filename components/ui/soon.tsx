import { useTranslations } from 'next-intl'

// Marks anything beyond the proof of concept.
export const Soon = () => {
  const t = useTranslations('common')
  return (
    <span className="inline-flex items-center rounded-xs bg-brass-200 px-2 text-micro font-semibold text-ink-900">
      {t('soon')}
    </span>
  )
}
