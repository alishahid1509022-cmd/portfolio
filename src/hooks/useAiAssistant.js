import { useCallback, useState } from 'react'
import { askPortfolioAi } from '@/services/aiAssistant'

const SUGGESTIONS = [
  'What tech stack do you use?',
  'Tell me about RoomSync',
  'Are you open to internships?',
]

/**
 * Local chat state for the public AI assistant widget.
 */
export function useAiAssistant() {
  const [messages, setMessages] = useState([])
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const send = useCallback(async (question) => {
    const trimmed = question.trim()
    if (!trimmed || sending) return

    const history = messages.map((message) => ({
      role: message.role,
      content: message.content,
    }))

    setSending(true)
    setError('')
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'user', content: trimmed }])

    try {
      const answer = await askPortfolioAi(trimmed, history)
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: 'assistant', content: answer },
      ])
    } catch (err) {
      setError(err.message || 'Could not get an AI response.')
    } finally {
      setSending(false)
    }
  }, [messages, sending])

  const clear = useCallback(() => {
    setMessages([])
    setError('')
  }, [])

  return { messages, sending, error, send, clear, suggestions: SUGGESTIONS }
}
