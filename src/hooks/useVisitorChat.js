import { useCallback, useEffect, useRef, useState } from 'react'
import {
  fetchVisitorMessages,
  loadVisitorChatSession,
  sendVisitorMessage,
  startVisitorChat,
} from '@/services/visitorChat'

const POLL_MS = 2500

/**
 * Visitor-facing chat state. Messages are loaded via secure RPCs and
 * polled for admin replies (visitors have no direct table SELECT, so
 * Postgres Changes realtime is admin-only).
 */
export function useVisitorChat() {
  const [session, setSession] = useState(() => loadVisitorChatSession())
  const [messages, setMessages] = useState([])
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const sessionRef = useRef(session)

  useEffect(() => {
    sessionRef.current = session
  }, [session])

  const refreshMessages = useCallback(async () => {
    const current = sessionRef.current
    if (!current) return
    try {
      const next = await fetchVisitorMessages(current.conversationId, current.visitorToken)
      setMessages(next)
      setError('')
    } catch (err) {
      setError(err.message || 'Could not load messages.')
    }
  }, [])

  useEffect(() => {
    if (!session) return undefined

    let active = true
    const tick = async () => {
      try {
        const next = await fetchVisitorMessages(session.conversationId, session.visitorToken)
        if (active) {
          setMessages(next)
          setError('')
          setStatus('ready')
        }
      } catch (err) {
        if (active) setError(err.message || 'Could not load messages.')
      }
    }

    tick()
    const interval = setInterval(tick, POLL_MS)
    return () => {
      active = false
      clearInterval(interval)
    }
  }, [session])

  const start = useCallback(async ({ name, email }) => {
    setError('')
    setStatus('starting')
    try {
      const next = await startVisitorChat({ name, email })
      setMessages([])
      setSession(next)
      setStatus('ready')
      return next
    } catch (err) {
      setStatus('idle')
      setError(err.message || 'Could not start chat.')
      throw err
    }
  }, [])

  const send = useCallback(
    async (content) => {
      if (!session || !content.trim()) return
      setSending(true)
      setError('')
      try {
        const message = await sendVisitorMessage(
          session.conversationId,
          session.visitorToken,
          content,
        )
        setMessages((prev) =>
          prev.some((item) => item.id === message.id) ? prev : [...prev, message],
        )
      } catch (err) {
        setError(err.message || 'Could not send message.')
        throw err
      } finally {
        setSending(false)
      }
    },
    [session],
  )

  return {
    session,
    messages: session ? messages : [],
    status,
    error,
    sending,
    start,
    send,
    refreshMessages,
  }
}
