import { prisma } from './_prisma.js'

const WINDOW_MINUTES = 15
const MAX_ATTEMPTS = 5

/**
 * Best-effort extraction of the real client IP behind Vercel's edge
 * network / any proxy. Never trust this for anything beyond rate
 * limiting (it's not authenticated).
 */
export function getClientIp(req) {
  const forwarded = req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for']
  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

/**
 * Checks whether `ip` has already made MAX_ATTEMPTS login attempts within
 * the last WINDOW_MINUTES. Read-only — does not record anything itself.
 */
export async function checkRateLimit(ip) {
  const windowStart = new Date(Date.now() - WINDOW_MINUTES * 60 * 1000)

  const attempts = await prisma.loginAttempt.findMany({
    where: { ip, createdAt: { gte: windowStart } },
    orderBy: { createdAt: 'asc' },
    select: { createdAt: true },
  })

  if (attempts.length < MAX_ATTEMPTS) {
    return { blocked: false }
  }

  const oldestInWindow = attempts[0].createdAt
  const retryAt = new Date(oldestInWindow.getTime() + WINDOW_MINUTES * 60 * 1000)
  const retryAfterSeconds = Math.max(1, Math.ceil((retryAt.getTime() - Date.now()) / 1000))

  return { blocked: true, retryAfterSeconds }
}

export async function recordAttempt(ip, email, success) {
  try {
    await prisma.loginAttempt.create({
      data: { ip, email: email || null, success: Boolean(success) },
    })
  } catch (error) {
    // Never let logging failures break the login flow itself.
    console.error('Failed to record login attempt:', error)
  }
}

/** Forgives past attempts for this IP once a login actually succeeds. */
export async function clearAttempts(ip) {
  try {
    await prisma.loginAttempt.deleteMany({ where: { ip } })
  } catch (error) {
    console.error('Failed to clear login attempts:', error)
  }
}
