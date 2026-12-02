import type { ReactNode } from 'react'
import { latin } from '../fonts'
import '../styles/globals.css'

export const metadata = { title: 'Rahguzar admin', robots: { index: false, follow: false } }

const AdminLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en" dir="ltr" className={latin.variable}>
    <body>{children}</body>
  </html>
)

export default AdminLayout
