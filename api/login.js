import { supabaseAdmin, supabaseAuthClient } from './_supabaseAdmin.js'
import { getClientIp, checkRateLimit, recordAttempt, clearAttempts } from './_rateLimit.js'
import { verifyRecaptcha } from './_recaptcha.js'

const RATE_LIMIT_MESSAGE =
  'Too many login attempts from your network. Please wait a few minutes and try again.'
const RECAPTCHA_MESSAGE = "We couldn't verify you're human. Please refresh the page and try again."
const GENERIC_CREDENTIALS_MESSAGE = 'Incorrect email or password.'
const GENERIC_ERROR_MESSAGE = 'Something went wrong signing you in. Please try again.'

/**
 * POST /api/login — the ONLY way the admin can authenticate. Proxies the
 * actual Supabase Auth password grant, but gates it behind:
 *   1. IP-based rate limiting (5 attempts / 15 min, see _rateLimit.js)
 *   2. Server-side reCAPTCHA v3 verification (never trust the client)
 *   3. An admin-role check on the resulting profile
 *
 * Every response is a clean, generic message — raw Supabase/Postgres
 * errors, attempt counts, or reCAPTCHA scores are never sent to the
 * frontend, only logged server-side.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const ip = getClientIp(req)

  // 1. Rate limit — checked before touching reCAPTCHA or Supabase at all.
  const rateLimit = await checkRateLimit(ip)
  if (rateLimit.blocked) {
    res.setHeader('Retry-After', String(rateLimit.retryAfterSeconds))
    return res.status(429).json({
      error: RATE_LIMIT_MESSAGE,
      reason: 'rate_limited',
      retryAfterSeconds: rateLimit.retryAfterSeconds,
    })
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {}
  const { email, password, recaptchaToken } = body

  if (!email || !password) {
    return res.status(400).json({ error: 'Please enter your email and password.' })
  }

  // 2. reCAPTCHA — must pass before we ever call Supabase with credentials.
  const recaptchaOk = await verifyRecaptcha(recaptchaToken, 'login')
  if (!recaptchaOk) {
    await recordAttempt(ip, email, false)
    return res.status(400).json({ error: RECAPTCHA_MESSAGE, reason: 'recaptcha' })
  }

  // 3. Actual credential check, proxied through our own backend so steps
  // 1 and 2 above can't be bypassed by calling Supabase directly... except
  // Supabase Auth is still reachable directly from the browser with the
  // anon key. That's an inherent limitation of client-side Supabase Auth;
  // this endpoint is what the app's own login form uses.
  const { data, error } = await supabaseAuthClient.auth.signInWithPassword({ email, password })

  if (error || !data?.session) {
    await recordAttempt(ip, email, false)
    const message = error?.message?.toLowerCase().includes('invalid login credentials')
      ? GENERIC_CREDENTIALS_MESSAGE
      : GENERIC_ERROR_MESSAGE
    return res.status(401).json({ error: message, reason: 'invalid_credentials' })
  }

  // 4. Defense in depth — only an admin profile may receive a session,
  // even though this project is designed to have exactly one user.
  const { data: profile, error: profileError } = await supabaseAdmin
    .from('profiles')
    .select('id, email, full_name, role')
    .eq('id', data.user.id)
    .single()

  if (profileError || profile?.role !== 'admin') {
    await recordAttempt(ip, email, false)
    await supabaseAuthClient.auth.signOut()
    return res.status(401).json({ error: GENERIC_CREDENTIALS_MESSAGE, reason: 'invalid_credentials' })
  }

  await recordAttempt(ip, email, true)
  await clearAttempts(ip)

  return res.status(200).json({ session: data.session })
}
