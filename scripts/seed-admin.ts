/**
 * Seeds the single Admin user for this project — creates the Supabase Auth
 * account and its linked `public.profiles` row (role = 'admin') directly,
 * instead of signing up through the UI.
 *
 * Usage:
 *   npm run seed:admin
 *
 * Required env vars (see .env.example):
 *   VITE_SUPABASE_URL          Supabase project URL
 *   SUPABASE_SERVICE_ROLE_KEY  Secret service_role key — Dashboard ->
 *                              Project Settings -> API Keys. NEVER commit
 *                              this or expose it to the frontend.
 *   ADMIN_EMAIL                Email for the admin account
 *   ADMIN_PASSWORD             Password for the admin account (>= 8 chars)
 *
 * This project is designed to have exactly ONE user — the Admin. Running
 * this script again is safe (idempotent): it updates the existing admin's
 * password/profile instead of creating a duplicate. It refuses to run if
 * it finds a *different* user already in the project.
 */
import 'dotenv/config'
import { createClient, type User } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.VITE_SUPABASE_URL
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY
const ADMIN_EMAIL = process.env.ADMIN_EMAIL
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD

function fail(message: string): never {
  console.error(`\n\u274c ${message}\n`)
  process.exit(1)
}

async function main() {
  if (!SUPABASE_URL) fail('Missing VITE_SUPABASE_URL in your environment (.env).')
  if (!SERVICE_ROLE_KEY) {
    fail(
      'Missing SUPABASE_SERVICE_ROLE_KEY in your environment (.env).\n' +
        '   Get it from: Supabase Dashboard \u2192 Project Settings \u2192 API Keys \u2192 service_role secret key.',
    )
  }
  if (!ADMIN_EMAIL) fail('Missing ADMIN_EMAIL in your environment (.env).')
  if (!ADMIN_PASSWORD) fail('Missing ADMIN_PASSWORD in your environment (.env).')
  if (ADMIN_PASSWORD.length < 8) fail('ADMIN_PASSWORD must be at least 8 characters.')

  const supabase = createClient(SUPABASE_URL as string, SERVICE_ROLE_KEY as string, {
    auth: { autoRefreshToken: false, persistSession: false },
  })

  console.log('Checking for existing users...')
  const { data: usersPage, error: listError } = await supabase.auth.admin.listUsers()
  if (listError) fail(`Failed to list existing users: ${listError.message}`)

  const existingUsers = usersPage.users
  const existingAdmin = existingUsers.find(
    (user) => user.email?.toLowerCase() === (ADMIN_EMAIL as string).toLowerCase(),
  )
  const otherUsers = existingUsers.filter((user) => user.id !== existingAdmin?.id)

  if (otherUsers.length > 0) {
    fail(
      `Found ${otherUsers.length} existing user(s) with a different email than ADMIN_EMAIL.\n` +
        '   This project is designed to have exactly ONE user (the Admin). Remove the other\n' +
        '   user(s) from Supabase Dashboard \u2192 Authentication \u2192 Users, then run this script again.',
    )
  }

  let user: User

  if (existingAdmin) {
    console.log(`Admin user already exists (${ADMIN_EMAIL}) \u2014 updating password...`)
    const { data, error } = await supabase.auth.admin.updateUserById(existingAdmin.id, {
      password: ADMIN_PASSWORD,
      email_confirm: true,
    })
    if (error || !data.user) fail(`Failed to update existing admin user: ${error?.message}`)
    user = data.user as User
  } else {
    console.log(`Creating admin user (${ADMIN_EMAIL})...`)
    const { data, error } = await supabase.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
    })
    if (error || !data.user) fail(`Failed to create admin user: ${error?.message}`)
    user = data.user as User
  }

  console.log('Seeding admin profile row...')
  const { error: profileError } = await supabase
    .from('profiles')
    .upsert(
      { id: user.id, email: ADMIN_EMAIL, full_name: 'Admin', role: 'admin' },
      { onConflict: 'id' },
    )

  if (profileError) fail(`Failed to seed profile row: ${profileError.message}`)

  console.log('\n\u2705 Admin user ready.')
  console.log(`   Email:    ${ADMIN_EMAIL}`)
  console.log('   Role:     admin')
  console.log(`   User ID:  ${user.id}`)
  console.log('\nYou can now log in at /login with this email and your ADMIN_PASSWORD.\n')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
