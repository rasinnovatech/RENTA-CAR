import { useTranslations } from 'next-intl'
import { ChatCircleText } from '@phosphor-icons/react/dist/ssr'
import { whatsappLink } from '@/lib/whatsapp'

export const WhatsAppButton = () => {
  const t = useTranslations('cta')
  return (
    <a
      href={whatsappLink(t('whatsappPrefill'))}
      className="fixed end-5 bottom-5 z-30 inline-flex min-h-12 items-center gap-2 rounded-pill bg-whatsapp px-4 font-semibold text-white shadow-float"
      aria-label={t('whatsapp')}
    >
      <ChatCircleText size={24} aria-hidden="true" />
      <span className="hidden sm:inline">{t('whatsapp')}</span>
    </a>
  )
}
