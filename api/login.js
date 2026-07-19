import { supabaseAdmin, supabaseAuthClient } from './_supabaseAdmin.js'
import { getClientIp, checkRateLimit, recordAttempt, clearAttempts } from './_rateLimit.js'
import { verifyRecaptcha } from './_recaptcha.js'

const RATE_LIMIT_MESSAGE =
  'Too many login attempts from your network. Please wait a few minutes and try again.'
const RECAPTCHA_MESSAGE = "We couldn't verify you're human. Please refresh the page and try again."
const GENERIC_CREDENTIALS_MESSAGE = 'Incorrect email or password.'
const GENERIC_ERROR_MESSAGE = 'Something went wrong signing you in. Please try again.'

/**
 * POST /api/login — password step of admin auth. Proxies Supabase Auth behind:
 *   1. IP-based rate limiting
 *   2. Server-side reCAPTCHA v3
 *   3. Admin-role check
 *
 * Returns a session at AAL1 plus an `mfa` field:
 *   - "required" → user must enter a TOTP code (2FA enabled on the account)
 *   - "ok"       → no TOTP enrolled; password-only access is allowed
 *
 * When 2FA is enabled, admin APIs still require AAL2 after MFA verify.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const ip = getClientIp(req)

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

  const recaptchaOk = await verifyRecaptcha(recaptchaToken, 'login')
  if (!recaptchaOk) {
    await recordAttempt(ip, email, false)
    return res.status(400).json({ error: RECAPTCHA_MESSAGE, reason: 'recaptcha' })
  }

  const { data, error } = await supabaseAuthClient.auth.signInWithPassword({ email, password })

  if (error || !data?.session) {
    await recordAttempt(ip, email, false)
    const message = error?.message?.toLowerCase().includes('invalid login credentials')
      ? GENERIC_CREDENTIALS_MESSAGE
      : GENERIC_ERROR_MESSAGE
    return res.status(401).json({ error: message, reason: 'invalid_credentials' })
  }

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

  // Determine whether this admin already has a verified TOTP factor.
  // MFA is optional — if none are enrolled, password-only login is enough.
  let mfa = 'ok'
  let factorId = null
  try {
    const { data: factorsData, error: factorsError } = await supabaseAdmin.auth.admin.mfa.listFactors({
      userId: data.user.id,
    })
    if (!factorsError) {
      const list = factorsData?.factors || factorsData?.totp || []
      const verified = list.filter(
        (factor) =>
          factor.status === 'verified' &&
          (!factor.factor_type || factor.factor_type === 'totp' || factor.factorType === 'totp'),
      )
      if (verified.length > 0) {
        mfa = 'required'
        factorId = verified[0].id
      }
    }
  } catch (factorsLookupError) {
    console.error('Failed to list MFA factors:', factorsLookupError)
  }

  // Password step succeeded — clear the IP lockout so a correct password
  // isn't punished while the user is typing their authenticator code.
  await recordAttempt(ip, email, true)
  await clearAttempts(ip)

  return res.status(200).json({
    session: data.session,
    mfa,
    factorId,
  })
}
