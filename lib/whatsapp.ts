import { business } from '@/config/business'

const digits = (value: string) => value.replace(/\D/g, '')

// Until the owner supplies a number, wa.me opens WhatsApp with the text ready and no recipient.
export const whatsappLink = (text: string) => {
  const number = business.whatsapp.startsWith('TODO_OWNER') ? '' : digits(business.whatsapp)
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
