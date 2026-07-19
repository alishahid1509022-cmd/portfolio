import { useCallback, useEffect, useState } from 'react'
import {
  fetchAdminMessages,
  fetchConversations,
  sendAdminMessage,
  subscribeToConversations,
  subscribeToMessages,
} from '@/services/adminChat'

/**
 * Admin inbox: conversation list + active thread, kept live via Supabase
 * Realtime postgres_changes.
 */
export function useAdminChat() {
  const [conversations, setConversations] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [messages, setMessages] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)

  const refreshConversations = useCallback(async () => {
    try {
      const rows = await fetchConversations()
      setConversations(rows)
      setError('')
    } catch (err) {
      setError(err.message || 'Failed to load conversations.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    fetchConversations()
      .then((rows) => {
        if (!active) return
        setConversations(rows)
        setError('')
      })
      .catch((err) => {
        if (!active) return
        setError(err.message || 'Failed to load conversations.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    const unsubscribe = subscribeToConversations(() => {
      refreshConversations()
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [refreshConversations])

  useEffect(() => {
    if (!activeId) return undefined

    let active = true

    fetchAdminMessages(activeId)
      .then((rows) => {
        if (active) setMessages(rows)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load messages.')
      })

    const unsubscribe = subscribeToMessages(activeId, (message) => {
      setMessages((prev) =>
        prev.some((item) => item.id === message.id) ? prev : [...prev, message],
      )
      refreshConversations()
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [activeId, refreshConversations])

  const selectConversation = useCallback((id) => {
    setActiveId(id)
    setMessages([])
  }, [])

  const send = useCallback(
    async (content) => {
      if (!activeId || !content.trim()) return
      setSending(true)
      setError('')
      try {
        const message = await sendAdminMessage(activeId, content)
        setMessages((prev) =>
          prev.some((item) => item.id === message.id) ? prev : [...prev, message],
        )
        await refreshConversations()
      } catch (err) {
        setError(err.message || 'Failed to send message.')
        throw err
      } finally {
        setSending(false)
      }
    },
    [activeId, refreshConversations],
  )

  const activeConversation =
    conversations.find((item) => item.id === activeId) || null

  return {
    conversations,
    activeId,
    setActiveId: selectConversation,
    activeConversation,
    messages: activeId ? messages : [],
    error,
    loading,
    sending,
    send,
    refreshConversations,
  }
}
