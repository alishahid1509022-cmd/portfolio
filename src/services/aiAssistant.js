/**
 * Asks the portfolio AI assistant (server-side Gemini/OpenAI via /api/ai-assistant).
 */
export async function askPortfolioAi(question, history = []) {
  const response = await fetch('/api/ai-assistant', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, history }),
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(data.error || 'Could not get an AI response.')
    error.retryAfterSeconds = data.retryAfterSeconds
    throw error
  }

  return data.answer
}
