# CLAUDE.md: working in the Rahguzar repo

Rahguzar is a bilingual (English/Urdu) rent-a-car website and admin panel for a single car rental business in Karachi. Customers book cars online, upload CNIC and licence, and pay an advance by JazzCash or EasyPaisa or cash on pickup. Staff run the business from `/admin`.

`PROMPT.md` is the full product and design specification. Read the relevant section before starting any task. This file is the short list of rules you follow on every task.

---

## 1. Before you start a task

1. Read `docs/progress.md` to see which phase the project is in and what's next.
2. Read the section of `PROMPT.md` that covers the task (pages: section 6, data: 7, booking: 8, admin: 9, payments: 10, design: 4 and 5).
3. Look at existing components in `components/` before writing a new one. Reuse first.
4. When you finish, update `docs/progress.md` in two or three lines: what changed, what's left, anything the owner must decide.

If the spec is ambiguous, pick the reading that best fits a premium, trustworthy Karachi business, implement it, and note the choice in `docs/decisions.md`. Don't stop to ask unless the choice is irreversible (data deletion, payments going live, a migration that drops data).

---

## 2. Stack

- Next.js App Router, React Server Components by default. `"use client"` only for components that need state, effects or browser APIs, and keep those leaf-sized.
- TypeScript strict with `noUncheckedIndexedAccess`. No `any`, no `as` casts except at a validated boundary, no `@ts-ignore`.
- Tailwind CSS v4 with our tokens only (`app/styles/tokens.css`). Radix UI or React Aria primitives, styled by us. **Not** shadcn/ui's styled components.
- Prisma + PostgreSQL. Auth.js for admin. `next-intl` for `en`/`ur`. React Hook Form + Zod. `date-fns-tz` with `Asia/Karachi`.
- Phosphor Icons (per-icon imports). No other icon set, no emoji.
- pnpm. Vitest for unit tests, Playwright for end-to-end.

Don't add a dependency without a reason you can state in one line in the PR/commit message. Never add: UI kits (MUI, Chakra, Mantine, DaisyUI, shadcn themes), animation libraries (Framer Motion, GSAP, Lottie), moment.js, lodash (use native), CSS-in-JS.

---

## 3. Repo layout

```
app/
  [locale]/                 public site (en, ur)
    (marketing)/            home, about, contact, feedback, services, policies
    fleet/                  fleet list and [slug] detail
    book/                   booking flow and [ref] status
    manage/                 find my booking
  admin/                    admin panel (English only, auth required)
  api/                      payment callbacks, cron, uploads
  styles/tokens.css         THE design tokens
components/
  ui/                       primitives: Button, Input, Select, DateRangePicker, Dialog, Sheet, Badge...
  brand/                    Logo, RouteLine, AjrakBorder, PlateTag, PriceLedger, BookingTicket, CarPlaceholder
  site/                     Header, Footer, WhatsAppButton, LanguageSwitch
  fleet/ booking/ admin/    feature components
lib/
  pricing.ts                pure pricing engine (no I/O)
  availability.ts           availability queries
  pk.ts                     CNIC, phone, plate, reference helpers
  payments/                 provider interface, jazzcash.ts, easypaisa.ts, mock.ts
  storage.ts                presigned upload/download for the private bucket
  whatsapp.ts               click-to-chat link builder with message templates
  auth.ts  db.ts  env.ts
config/business.ts          business facts; TODO_OWNER placeholders live here only
messages/en.json  messages/ur.json
prisma/schema.prisma  prisma/migrations/  prisma/seed.ts
public/brand/               logo SVGs, favicons
docs/                       progress, decisions, design-system, photo-brief, launch, qa, urdu-review
tests/unit/  tests/e2e/
```

---

## 4. Design rules (the short version of PROMPT.md sections 4 and 5)

The owner's main fear is a site that looks "vibe-coded" or AI-generated. Every UI change is judged against this list.

**Use only tokens.**

- Colors: mangrove (brand green), brass (accent lines and figures, never big fills), limestone (page bg), paper (surfaces), ink (text), madder (errors/booked), indigo (info), whatsapp. Components use the semantic aliases (`bg-surface`, `text-muted`, `border-line`, `bg-brand`), never raw hex and never Tailwind defaults like `gray-200` or `blue-600`.
- Spacing: 4px scale only (`1,2,3,4,5,6,8,10,12,16,20,24,32`). No arbitrary values like `p-[13px]`.
- Radius by object: photos 0 or `md`, inputs/buttons `sm`, badges `xs`, booking ticket `ticket`, WhatsApp button and chips `pill`. Not one radius everywhere.
- Two shadows exist: `shadow-float` and `shadow-focus`. Prefer borders and tonal surfaces.
- Type: Schibsted Grotesk for Latin, Gulzar for Urdu headings, Noto Nastaliq Urdu for Urdu text. Use the named type tokens (`text-h1`, `text-body`, `text-price`...). Tabular figures for all numbers.

**Never:**

- purple/violet/blue gradients, gradient text, glow blobs, glassmorphism panels
- emoji in the UI; icons in colored circles; three identical icon-on-top feature cards
- ALL-CAPS tracked eyebrow labels above headings; "01/02/03" on things that aren't steps
- "→" glued to link text; "Get Started"; "seamless", "elevate", "unleash", "hassle-free"
- fade-up-on-scroll on every section; hover lift + shadow on every card
- one word of a headline in a different color or italic
- lorem ipsum, fake names, fake reviews, made-up stats
- stock or AI-generated car photos (use `CarPlaceholder` until real photos exist)
- any "Built with…", "Made by…", generator meta tag, AI tool name, or watermark in shipped output, including HTML comments, `console.log`, OG images and the footer

**Always:**

- Start-aligned text. Centered only for empty states and the confirmation screen.
- Logical properties only: `ms-/me-/ps-/pe-/start-/end-/text-start`. Never `ml-/mr-/pl-/pr-/left-/right-/text-left/text-right` in components. Mirror directional icons with `rtl:-scale-x-100`.
- One bold element per page; everything else quiet. The Home one is the Nastaliq tagline with the brass route line.
- Motion: `transform`/`opacity` only, tokens `fast/base/slow`, the one orchestrated hero moment, and responsive motion that shows what changed. Respect `prefers-reduced-motion`.
- Visible brass focus ring on every interactive element via `:focus-visible`.

**Self-check after any UI work.** Screenshot the changed page at 390px and 1440px in `en` and `ur`. Look at it. Ask: "If the logo were hidden, could you tell this was made for a Karachi rental company?" and "Does anything here look like a default template?" Fix before calling it done.

---

## 5. Bilingual and RTL rules

- No user-facing string in a component. Everything goes in `messages/en.json` and `messages/ur.json` with the same keys. Add both languages in the same change. If you aren't confident in the Urdu, write your best version and add the key to `docs/urdu-review.md`.
- `<html lang dir>` is set from the locale in the root layout. Never hard-code `dir`.
- Wrap numbers, phone numbers, CNIC, booking references, plate tags and English brand names inside Urdu text in `<bdi>`.
- Western digits in both locales. Currency: `Rs 12,500` (en), `12,500 روپے` (ur), via `formatPKR(amount, locale)` in `lib/format.ts`. Dates via `formatDate` helpers in Karachi time.
- Nastaliq needs height: Urdu body line-height 2.1, headings 1.7, and give buttons, inputs, chips and table cells enough block padding that descenders don't clip. Check every new component in Urdu.
- No `letter-spacing`, `italic`, `uppercase` or `text-overflow: ellipsis` on Urdu text.
- Translatable DB content uses `fieldEn` / `fieldUr` pairs. Use `pickLocale(obj, 'description', locale)` from `lib/i18n.ts`.
- Admin is English only.

---

## 6. Code conventions

- Named exports. Components are `const Name = (props: NameProps) => …` with `type` (not `interface`) props.
- File names: `kebab-case.tsx` for files, `PascalCase` for components.
- Server-first data: fetch in server components or server actions through `lib/` functions. No client-side fetching of public data.
- Mutations are server actions in `actions.ts` next to the route, each starting with Zod validation and (for admin) a role check: `await requireRole('MANAGER')`.
- Shared Zod schemas live in `lib/schemas/` and are used by both the form and the action.
- Money: integer rupees (`Int`) everywhere. Convert to paisa (× 100) only inside the payment adapters. Never use floats for money.
- Time: store UTC, compute and display in `Asia/Karachi`. Never `new Date().getHours()` for business logic; use `lib/time.ts` helpers.
- Errors: throw typed errors in `lib/` (`BookingConflictError`, `PaymentVerificationError`); catch at the action boundary and return `{ ok: false, error: { code, messageKey } }` so the UI shows a translated message. Never show raw error text to customers.
- No `console.log` in committed code. Use `lib/logger.ts`, which strips PII.
- Comments explain why, not what. No commented-out code.
- Keep functions small and single-purpose; the pricing engine in particular stays pure and I/O-free.

---

## 7. Business rules you must not break

- **Prices are computed on the server** with `lib/pricing.ts` and saved as `Booking.quoteSnapshot`. The client price is display only.
- **Double bookings are prevented by the Postgres exclusion constraint** (`booking_no_overlap`). Don't remove or weaken it. App-level checks exist for nice messages only. Catch the constraint error and map it to `BookingConflictError`.
- **Payment success requires server-side verification** (hash + IPN or status inquiry). A redirect back to our site is never proof of payment. Callbacks are idempotent on `providerTxnRef`. Compare hashes with `timingSafeEqual`.
- **Holds expire.** `PENDING_PAYMENT` bookings have `holdExpiresAt`; the cron in `app/api/cron/expire-holds` moves them to `EXPIRED`.
- **Status changes go through `transitionBooking()`** in `lib/bookings.ts`, which validates the transition and writes `BookingStatusChange` and `AuditLog`. Never update `Booking.status` directly.
- **CNIC data:** never store the full CNIC number in the DB, logs, emails or analytics, only `cnicHash` and `cnicLast4`. Document images live in the private bucket, are served only through 5-minute signed URLs to logged-in admins, and every view is audit-logged. The retention cron purges them.
- **Self-drive eligibility:** car must allow it, customer meets `minSelfDriveAge`, licence uploaded, not blocked. Offer the with-driver alternative when refusing.
- **`TODO_OWNER` placeholders** live only in `config/business.ts` and seeded settings. Production builds fail if any remain. Never invent a phone number, address, NTN or review to fill a gap.
- **Payments in production** stay disabled (`PAYMENTS_ENABLED=false`) until the owner provides live merchant credentials. Never switch `*_ENV` to `live` yourself.

---

## 8. Quality bar

A task is done only when all of these hold:

- `pnpm lint`, `pnpm typecheck`, `pnpm test` pass. Run the Playwright specs that touch what you changed (`pnpm e2e -- <spec>`); the full suite runs in CI.
- New logic in `lib/` has unit tests. The pricing engine and `lib/pk.ts` stay at 100% branch coverage.
- New pages and flows work in both locales at 390px and 1440px, by keyboard, with no console errors and no hydration warnings.
- Accessibility: labels on every input, errors linked with `aria-describedby`, focus management in dialogs and step changes, color never the only signal, tap targets ≥ 44px.
- Performance: no new client JS on public pages without reason; images through `next/image` with explicit sizes; no layout shift.
- The anti-template scan test (`tests/unit/no-template-tells.test.ts`) passes.
- `docs/progress.md` is updated.

When a test fails, fix the cause. Never skip, delete or loosen a test to get green, and never mark a payment or booking test as flaky to move on.

---

## 9. Commands

```bash
pnpm dev                 # local dev at http://localhost:3000 (mock payments)
pnpm db:migrate          # prisma migrate dev
pnpm db:seed             # seed 10 cars, packages, FAQs, settings, an owner admin
pnpm db:studio
pnpm lint && pnpm typecheck
pnpm test                # vitest
pnpm e2e                 # playwright (both locales, mobile + desktop)
pnpm build               # fails on TODO_OWNER in production mode
```

Local admin login after seeding: `owner@rahguzar.local` with the password printed by the seed script (never commit a real password).

---

## 10. Environment variables

Validated at startup in `lib/env.ts`; the app refuses to boot if one is missing or malformed. Keep `.env.example` in sync and never commit `.env*` files with values.

`DATABASE_URL`, `AUTH_SECRET`, `CNIC_PEPPER`, `S3_ENDPOINT`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `RESEND_API_KEY`, `MAIL_FROM`, `OWNER_ALERT_EMAIL`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `PAYMENTS_ENABLED`, `JAZZCASH_ENV`, `JAZZCASH_MERCHANT_ID`, `JAZZCASH_PASSWORD`, `JAZZCASH_INTEGRITY_SALT`, `EASYPAISA_ENV`, `EASYPAISA_STORE_ID`, `EASYPAISA_HASH_KEY`, `CRON_SECRET`, `NEXT_PUBLIC_SITE_URL`, `SENTRY_DSN`, `NEXT_PUBLIC_ANALYTICS_DOMAIN`.

---

## 11. Do and don't, quick reference

| Do | Don't |
|---|---|
| Reuse `components/ui` and `components/brand` | Create a second Button or Card |
| Add tokens deliberately and document them | Use arbitrary values or default Tailwind colors |
| Write copy in plain, specific language from section 12 of PROMPT.md | Write marketing filler or invent facts |
| Use `CarPlaceholder` until real photos arrive | Use stock or AI images |
| Put business facts in `config/business.ts` | Hard-code phone numbers or addresses in components |
| Route every status change through `transitionBooking()` | Write `prisma.booking.update({ status })` |
| Verify payments server-side | Trust query params on the return URL |
| Log through `lib/logger.ts` | Log CNIC numbers, phone numbers or payment payloads |
| Check every UI change in Urdu RTL | Assume LTR layouts mirror correctly |
| Record judgement calls in `docs/decisions.md` | Stop and wait for answers on reversible choices |
| Keep the footer credit to "© Rahguzar Rent a Car, Karachi" | Add "built with" credits, AI mentions or watermarks |
