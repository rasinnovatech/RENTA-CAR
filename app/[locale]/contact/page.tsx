import { setRequestLocale } from 'next-intl/server'
import { useTranslations } from 'next-intl'
import { PageShell } from '@/components/site/page-shell'
import { SimpleForm } from '@/components/site/simple-form'
import { business } from '@/config/business'
import { whatsappLink } from '@/lib/whatsapp'

const known = (value: string) => (value.startsWith('TODO_OWNER') ? null : value)

const Contact = () => {
  const t = useTranslations('contact')
  const cta = useTranslations('cta')
  const rows = [
    [t('phone'), known(business.phone)],
    [t('address'), known(business.address)],
    [t('hours'), known(business.workingHours)],
  ] as const
  return (
    <PageShell>
      <div className="container-page grid gap-12 py-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <h1 className="text-h1">{t('title')}</h1>
          <a
            href={whatsappLink(cta('whatsappPrefill'))}
            className="inline-flex min-h-11 w-fit items-center rounded-sm bg-whatsapp px-5 font-semibold text-white"
          >
            {cta('whatsapp')}
          </a>
          <dl className="divide-y divide-line border-y border-line">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3">
                <dt className="text-muted">{label}</dt>
                <dd className="font-semibold">
                  <bdi>{value ?? t('pending')}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <SimpleForm kind="contact" />
      </div>
    </PageShell>
  )
}

const ContactPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  setRequestLocale((await params).locale)
  return <Contact />
}

export default ContactPage
