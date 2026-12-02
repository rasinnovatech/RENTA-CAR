import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import { PageShell } from '@/components/site/page-shell'

const DOCS = ['rental-terms', 'privacy'] as const
type Doc = (typeof DOCS)[number]

export const generateStaticParams = () => DOCS.map((doc) => ({ doc }))

const Policy = ({ doc }: { doc: Doc }) => {
  const t = useTranslations('policies')
  return (
    <PageShell>
      <div className="container-page flex max-w-3xl flex-col gap-4 py-12">
        <h1 className="text-h1">{t(`${doc}.title`)}</h1>
        <p>{t('body')}</p>
      </div>
    </PageShell>
  )
}

const PolicyPage = async ({ params }: { params: Promise<{ locale: string; doc: string }> }) => {
  const { locale, doc } = await params
  setRequestLocale(locale)
  const known = DOCS.find((d) => d === doc)
  if (!known) notFound()
  return <Policy doc={known} />
}

export default PolicyPage
