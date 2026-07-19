import { AI_SYSTEM_INSTRUCTION, getPortfolioContext } from './_portfolioContext.js'

const GEMINI_MODELS = [
  process.env.GEMINI_MODEL,
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-flash-latest',
  'gemini-2.5-flash-lite',
].filter(Boolean)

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

function friendlyProviderError(status, payload) {
  const message = payload?.error?.message || ''
  const lower = message.toLowerCase()

  if (status === 429 || lower.includes('quota') || lower.includes('resource_exhausted')) {
    return 'Gemini quota is exhausted for this API key. Create a new free key at https://aistudio.google.com/apikey or enable billing, then update GEMINI_API_KEY.'
  }
  if (status === 403 || lower.includes('denied') || lower.includes('permission')) {
    return 'This Gemini API key is not allowed to use the model. Create a new key in Google AI Studio and make sure the Generative Language API is enabled.'
  }
  if (status === 400 && lower.includes('api key')) {
    return 'The Gemini API key looks invalid. Please paste a key from https://aistudio.google.com/apikey (usually starts with AIza).'
  }
  return 'The AI service is temporarily unavailable. Please try again.'
}

async function generateWithGemini(question, history) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    throw new Error('AI is not configured yet. Missing GEMINI_API_KEY.')
  }

  const contents = [
    ...history.slice(-6).map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.content }],
    })),
    { role: 'user', parts: [{ text: question }] },
  ]

  const body = {
    systemInstruction: {
      parts: [{ text: `${AI_SYSTEM_INSTRUCTION}\n\n${getPortfolioContext()}` }],
    },
    contents,
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 400,
    },
  }

  let lastError = null

  for (const model of GEMINI_MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    const data = await response.json().catch(() => ({}))

    if (response.ok) {
      const text = data?.candidates?.[0]?.content?.parts?.map((part) => part.text).join('')?.trim()
      if (text) return text
      lastError = new Error('The AI returned an empty response. Please try again.')
      continue
    }

    console.error(`Gemini error (${model}):`, data?.error || data)
    lastError = new Error(friendlyProviderError(response.status, data))

    // Auth/key problems won't be fixed by trying another model.
    if (response.status === 400 || response.status === 401 || response.status === 403) {
      break
    }
  }

  throw lastError || new Error('The AI service is temporarily unavailable. Please try again.')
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
