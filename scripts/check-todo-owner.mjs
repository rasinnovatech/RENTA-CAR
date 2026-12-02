// Production builds must not ship TODO_OWNER placeholders (PROMPT.md 13.4 #11).
import { readFileSync } from 'node:fs'

// `pnpm build` is always a production build; only an explicit opt-out skips the check.
const production = process.env.NODE_ENV !== 'development'
if (!production || process.env.ALLOW_TODO_OWNER) process.exit(0)

const source = readFileSync(new URL('../config/business.ts', import.meta.url), 'utf8')
const hits = source
  .split('\n')
  .filter((line) => line.includes('TODO_OWNER') && !line.trim().startsWith('//'))
if (hits.length > 0) {
  process.stderr.write(
    `Build blocked: ${hits.length} TODO_OWNER value(s) remain in config/business.ts.\nSet ALLOW_TODO_OWNER=1 for a staging build.\n`,
  )
  process.exit(1)
}
