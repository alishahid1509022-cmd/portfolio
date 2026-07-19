import { getClientIp, checkAiRateLimit, recordAiAttempt } from './_rateLimit.js'
import { generatePortfolioReply } from './_aiProvider.js'

const MAX_QUESTION_LENGTH = 400
const MAX_HISTORY = 6

/**
 * POST /api/ai-assistant
 * Body: { question: string, history?: { role: 'user'|'assistant', content: string }[] }
 *
 * Returns a short answer grounded in Ali's portfolio facts. API keys never
 * leave the server (Gemini by default, OpenAI if AI_PROVIDER=openai).
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const ip = getClientIp(req)
  const rateLimit = await checkAiRateLimit(ip)
  if (rateLimit.blocked) {
    res.setHeader('Retry-After', String(rateLimit.retryAfterSeconds))
    return res.status(429).json({
      error: 'You have asked quite a few questions. Please wait a few minutes and try again.',
      retryAfterSeconds: rateLimit.retryAfterSeconds,
    })
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {}
  const question = typeof body.question === 'string' ? body.question.trim() : ''
  const history = Array.isArray(body.history) ? body.history.slice(-MAX_HISTORY) : []

  if (!question) {
    return res.status(400).json({ error: 'Please enter a question.' })
  }
  if (question.length > MAX_QUESTION_LENGTH) {
    return res.status(400).json({ error: `Please keep questions under ${MAX_QUESTION_LENGTH} characters.` })
  }

  const safeHistory = history
    .filter(
      (item) =>
        item &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string' &&
        item.content.trim().length > 0,
    )
    .map((item) => ({
      role: item.role,
      content: item.content.trim().slice(0, MAX_QUESTION_LENGTH),
    }))

  try {
    await recordAiAttempt(ip)
    const answer = await generatePortfolioReply(question, safeHistory)
    return res.status(200).json({ answer })
  } catch (error) {
    console.error('AI assistant failed:', error)
    return res.status(503).json({
      error: error.message || 'The AI assistant is unavailable right now. Please try again later.',
    })
  }
}
