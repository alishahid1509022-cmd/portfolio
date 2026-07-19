import { AI_SYSTEM_INSTRUCTION, getPortfolioContext } from './_portfolioContext.js'

/**
 * Calls Google Gemini (default) or OpenAI based on AI_PROVIDER.
 * API keys stay server-only — never sent to the browser.
 */
export async function generatePortfolioReply(question, history = []) {
  const provider = (process.env.AI_PROVIDER || 'gemini').toLowerCase()

  if (provider === 'openai') {
    return generateWithOpenAI(question, history)
  }
  return generateWithGemini(question, history)
}

async function generateWithGemini(question, history) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    throw new Error('AI is not configured yet. Missing GEMINI_API_KEY.')
  }

  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash'
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

  const contents = [
    ...history.slice(-6).map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.content }],
    })),
    { role: 'user', parts: [{ text: question }] },
  ]

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: `${AI_SYSTEM_INSTRUCTION}\n\n${getPortfolioContext()}` }],
      },
      contents,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 400,
      },
    }),
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    console.error('Gemini error:', data)
    throw new Error('The AI service is temporarily unavailable. Please try again.')
  }

  const text = data?.candidates?.[0]?.content?.parts?.map((part) => part.text).join('')?.trim()
  if (!text) {
    throw new Error('The AI returned an empty response. Please try again.')
  }
  return text
}

async function generateWithOpenAI(question, history) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    throw new Error('AI is not configured yet. Missing OPENAI_API_KEY.')
  }

  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'
  const messages = [
    { role: 'system', content: `${AI_SYSTEM_INSTRUCTION}\n\n${getPortfolioContext()}` },
    ...history.slice(-6).map((item) => ({
      role: item.role === 'assistant' ? 'assistant' : 'user',
      content: item.content,
    })),
    { role: 'user', content: question },
  ]

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.4,
      max_tokens: 400,
    }),
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    console.error('OpenAI error:', data)
    throw new Error('The AI service is temporarily unavailable. Please try again.')
  }

  const text = data?.choices?.[0]?.message?.content?.trim()
  if (!text) {
    throw new Error('The AI returned an empty response. Please try again.')
  }
  return text
}
