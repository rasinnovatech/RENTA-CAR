import { setRequestLocale } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import { PageShell } from '@/components/site/page-shell'
import { SimpleForm } from '@/components/site/simple-form'

const Feedback = () => {
  const t = useTranslations('feedback')
  return (
    <PageShell>
      <div className="container-page grid gap-12 py-12 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h1 className="text-h1">{t('title')}</h1>
          <p className="text-lead text-muted">{t('intro')}</p>
          <p className="border border-dashed border-line p-4 text-muted">{t('none')}</p>
        </div>
        <SimpleForm kind="feedback" />
      </div>
    </PageShell>
  )
}

const FeedbackPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  setRequestLocale((await params).locale)
  return <Feedback />
}

export default FeedbackPage
