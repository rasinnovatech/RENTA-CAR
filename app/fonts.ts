import { Gulzar, Noto_Nastaliq_Urdu, Schibsted_Grotesk } from 'next/font/google'

export const latin = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: 'variable',
  display: 'swap',
  variable: '--nf-latin',
})

export const urduDisplay = Gulzar({
  subsets: ['arabic', 'latin'],
  weight: '400',
  display: 'swap',
  variable: '--nf-urdu-display',
})

export const urduText = Noto_Nastaliq_Urdu({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  display: 'swap',
  preload: false,
  variable: '--nf-urdu-text',
})
