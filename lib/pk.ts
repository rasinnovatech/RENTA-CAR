export const normaliseCnic = (input: string): string | null => {
  const digits = input.replace(/\D/g, '')
  if (digits.length !== 13) return null
  return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12)}`
}

export const normalisePhone = (input: string): string | null => {
  const compact = input.replace(/[\s-]/g, '')
  const local = compact.replace(/^(?:\+92|0092|92|0)/, '')
  return /^3\d{9}$/.test(local) ? `+92${local}` : null
}

export const displayPhone = (e164: string) => `0${e164.slice(3, 6)} ${e164.slice(6)}`

const REF_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

export const bookingReference = (random: () => number = Math.random) =>
  `RG-${Array.from({ length: 6 }, () => REF_ALPHABET[Math.floor(random() * REF_ALPHABET.length)]).join('')}`
