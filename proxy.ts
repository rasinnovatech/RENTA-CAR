import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

// Locale detection honours Accept-Language, so Urdu browsers land on /ur from "/".
export default createMiddleware(routing)

export const config = {
  matcher: ['/((?!admin|api|dev|_next|_vercel|.*\\..*).*)'],
}
