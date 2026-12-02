import type { ReactNode } from 'react'
import { Footer } from './footer'
import { Header } from './header'
import { WhatsAppButton } from './whatsapp-button'

export const PageShell = ({ children }: { children: ReactNode }) => (
  <>
    <Header />
    <main>{children}</main>
    <Footer />
    <WhatsAppButton />
  </>
)
