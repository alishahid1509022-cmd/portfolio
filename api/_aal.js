/**
 * Reads the Authenticator Assurance Level from a Supabase access token.
 * Tokens include an `aal` claim: "aal1" (password only) or "aal2" (MFA verified).
 */
export function getAalFromAccessToken(token) {
  try {
    const payload = token.split('.')[1]
    if (!payload) return null
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
    const json = Buffer.from(normalized, 'base64').toString('utf8')
    const claims = JSON.parse(json)
    return claims.aal || null
  } catch {
    return null
  }
}
