# Decisions

- **Prisma 7.10.1 (stable), not 8.0 RC.** npm `latest` currently points at a release candidate. Prisma 7 uses `prisma.config.ts`, the `prisma-client` generator (output `lib/generated/prisma`) and the `@prisma/adapter-pg` driver adapter.
- **No root layout.** `app/[locale]/layout.tsx` and (later) `app/admin/layout.tsx` each own `<html>`, so `lang`/`dir` come from the locale and are never hard-coded.
- **`proxy.ts`** (Next 16's name for middleware) runs next-intl routing; `/admin`, `/api`, `/dev` are excluded.
- **next/font variables are prefixed `--nf-`** so Tailwind's `--font-*` theme names don't collide with them.
- **Env:** Phase 0 validates only the variables in use; each later phase adds its own to `lib/env.ts` and `.env.example`.
- **TODO_OWNER guard** treats every `pnpm build` as production unless `ALLOW_TODO_OWNER` is set.
- **TypeScript 6.0, not 7.** typescript-eslint supports `<6.1`; revisit when it supports 7.
