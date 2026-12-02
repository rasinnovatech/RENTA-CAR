import { setRequestLocale } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import { PageShell } from '@/components/site/page-shell'

const SECTIONS = [
  ['story', 'storyBody'],
  ['care', 'careBody'],
  ['drivers', 'driversBody'],
  ['where', 'whereBody'],
] as const

const About = () => {
  const t = useTranslations('about')
  return (
    <PageShell>
      <div className="container-page flex max-w-3xl flex-col gap-8 py-12">
        <h1 className="text-h1">{t('title')}</h1>
        {SECTIONS.map(([head, body]) => (
          <section key={head} className="flex flex-col gap-2">
            <h2 className="text-h2">{t(head)}</h2>
            <p>{t(body)}</p>
          </section>
        ))}
      </div>
    </PageShell>
  )
}

const AboutPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  setRequestLocale((await params).locale)
  return <About />
}

export default AboutPage
