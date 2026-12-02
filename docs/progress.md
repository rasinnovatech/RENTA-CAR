# Progress

## Phase 0: Foundations — done
Next.js 16, TypeScript strict, Tailwind v4 tokens-only theme, next-intl (`en`/`ur`, RTL), Prisma 7 schema, env validation, ESLint rules, Vitest, CI. `pnpm build` fails on `TODO_OWNER` unless `ALLOW_TODO_OWNER=1`.

## POC build — done (static data, no database)
Working in both languages: Home (Nastaliq hero, animated brass route, booking ticket), Fleet (URL filters, sort, price for chosen dates), Car detail (specs, prices, live price ledger), Booking (validated form, live ledger, cash-on-pickup demo confirmation with reference), Services (6 pages), About, Contact, Feedback (validated forms, nothing sent), Policies (stub), 404, `/admin` (coming soon).
Brand pieces: wordmark and mark, route line, ajrak border, plate tag, price ledger, car silhouettes as photo placeholders.
Tests: pricing, `lib/pk.ts`, anti-template scan.

## Coming soon (marked in the UI where relevant)
Database and live availability calendar, document upload, JazzCash/EasyPaisa, saving bookings/messages/reviews, email, admin panel, SEO/JSON-LD, real photos, full copy for services/about/policies, `/design` page.

## Owner must decide
PROMPT.md section 15: prices, business details (`config/business.ts`), merchant accounts, photos, Urdu review (`docs/urdu-review.md`).
