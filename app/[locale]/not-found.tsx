import { useTranslations } from 'next-intl'
import { PageShell } from '@/components/site/page-shell'
import { LinkButton } from '@/components/ui/button'

const NotFound = () => {
  const t = useTranslations('notFound')
  const nav = useTranslations('nav')
  return (
    <PageShell>
      <div className="container-page flex flex-col items-start gap-4 py-24">
        <h1 className="text-h1">{t('title')}</h1>
        <p>{t('body')}</p>
        <LinkButton href="/fleet">{nav('fleet')}</LinkButton>
      </div>
    </PageShell>
  )
}

export default NotFound
