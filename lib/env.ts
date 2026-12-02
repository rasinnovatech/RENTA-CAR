import { createEnv } from '@t3-oss/env-nextjs'
import { z } from 'zod'

// Later phases add S3, Resend, Turnstile and payment keys; each is added here when its phase lands.
export const env = createEnv({
  server: {
    DATABASE_URL: z.string().url(),
    AUTH_SECRET: z.string().min(32),
    CNIC_PEPPER: z.string().min(16),
    PAYMENTS_ENABLED: z.enum(['true', 'false']).default('false'),
  },
  client: {
    NEXT_PUBLIC_SITE_URL: z.string().url(),
  },
  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    AUTH_SECRET: process.env.AUTH_SECRET,
    CNIC_PEPPER: process.env.CNIC_PEPPER,
    PAYMENTS_ENABLED: process.env.PAYMENTS_ENABLED,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },
  skipValidation: process.env.SKIP_ENV_VALIDATION === '1',
  emptyStringAsUndefined: true,
})
