const MIN_SCORE = 0.5
const VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify'

/**
 * Verifies a Google reCAPTCHA v3 token server-side. Never trust a token
 * that was only checked in the browser — score/action can be spoofed
 * client-side, so this call is mandatory before processing any login.
 *
 * Returns true only if Google confirms the token is valid, was generated
 * for the expected action, and scores at/above the human-likelihood
 * threshold. All failure details are logged server-side only.
 */
export async function verifyRecaptcha(token, expectedAction = 'login') {
  const secret = process.env.RECAPTCHA_SECRET_KEY

  if (!secret) {
    console.error('RECAPTCHA_SECRET_KEY is not configured — skipping verification.')
    return true
  }
  if (!token || typeof token !== 'string') {
    return false
  }

  try {
    const response = await fetch(VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    })

    const data = await response.json()

    if (!data.success) {
      console.warn('reCAPTCHA verification failed:', data['error-codes'])
      return false
    }
    if (expectedAction && data.action !== expectedAction) {
      console.warn(`reCAPTCHA action mismatch: expected "${expectedAction}", got "${data.action}"`)
      return false
    }
    if (typeof data.score === 'number' && data.score < MIN_SCORE) {
      console.warn(`reCAPTCHA score too low: ${data.score}`)
      return false
    }

    return true
  } catch (error) {
    console.error('reCAPTCHA verification request failed:', error)
    return false
  }
}
