import 'dotenv/config'
import { defineConfig } from 'prisma/config'

// Used only by the Prisma CLI (generate/migrate/studio). The app itself
// connects via the @prisma/adapter-pg driver adapter — see api/_prisma.js.
// CLI operations (migrate/db push) use the session-mode pooler (DIRECT_URL)
// since Supabase's transaction-mode pooler doesn't reliably support the
// prepared statements/DDL the CLI needs. Falls back to an empty string so
// `prisma generate` still works before env vars are configured.
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? '',
  },
})
