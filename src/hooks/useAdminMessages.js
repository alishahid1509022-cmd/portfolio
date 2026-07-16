import { useCallback, useEffect, useState } from 'react'
import { fetchContactMessages, updateContactMessageStatus } from '@/services/adminApi'

const POLL_INTERVAL_MS = 15000

/**
 * Loads all contact messages for the admin area and keeps them fresh via
 * polling. Shared by the Dashboard (aggregate stats) and Queries (full
 * list + status updates) pages so both stay in sync.
 */
export function useAdminMessages() {
  const [messages, setMessages] = useState(null)
  const [error, setError] = useState('')
  const [refreshing, setRefreshing] = useState(false)

  const load = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setRefreshing(true)
    try {
      const data = await fetchContactMessages()
      setMessages(data.messages)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      if (!silent) setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- see note in Admin dashboard: async fetch, state only touched after await.
    load({ silent: true })
    const interval = setInterval(() => load({ silent: true }), POLL_INTERVAL_MS)
    return () => clearInterval(interval)
  }, [load])

  const setStatus = useCallback(async (id, status) => {
    await updateContactMessageStatus(id, status)
    setMessages((prev) =>
      prev ? prev.map((message) => (message.id === id ? { ...message, status } : message)) : prev,
    )
  }, [])

  return { messages, error, refreshing, refresh: load, setStatus }
}
