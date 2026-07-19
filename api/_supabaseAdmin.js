import { createClient } from '@supabase/supabase-js'
import { getAalFromAccessToken } from './_aal.js'

const supabaseUrl = process.env.VITE_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const anonKey = process.env.VITE_SUPABASE_ANON_KEY

// Service-role client: bypasses RLS. Server-only — never import this from
// frontend code. Used to verify Supabase Auth JWTs and check admin role.
export const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})

// Anon-key client used server-side ONLY to proxy the password-grant sign-in
// through our own rate-limit + reCAPTCHA gate in /api/login. The anon key
// has no elevated privileges, so this is safe to use here — it's the same
// key the browser would otherwise use directly.
export const supabaseAuthClient = createClient(supabaseUrl, anonKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})

/**
 * Verifies the request's `Authorization: Bearer <supabase-jwt>` header and
 * confirms the user has an admin profile AND has completed MFA (AAL2).
 * Returns `{ user, profile }` on success, or `null` otherwise.
 */
export async function requireAdmin(req) {
  const header = req.headers.authorization || ''
  const [scheme, token] = header.split(' ')
  if (scheme !== 'Bearer' || !token) return null

  // Password-only sessions (aal1) cannot call admin APIs.
  if (getAalFromAccessToken(token) !== 'aal2') return null

  const { data: userData, error: userError } = await supabaseAdmin.auth.getUser(token)
  if (userError || !userData?.user) return null

  const { data: profile, error: profileError } = await supabaseAdmin
    .from('profiles')
    .select('id, email, full_name, role')
    .eq('id', userData.user.id)
    .single()

  if (profileError || profile?.role !== 'admin') return null

  return { user: userData.user, profile }
}
