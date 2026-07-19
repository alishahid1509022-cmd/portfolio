import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from './hooks'
import { injectAdminReducers } from './injectAdminReducers'
import { startAuthListener, selectAuthStatus } from './slices/authSlice'
import { fetchMessages } from './slices/adminMessagesSlice'

const POLL_INTERVAL_MS = 15000

let adminReducersInjected = false

function ensureAdminReducers() {
  if (adminReducersInjected) return
  injectAdminReducers()
  adminReducersInjected = true
}

/**
 * Replaces the old AuthProvider. Injects admin Redux slices, starts the
 * Supabase auth listener, and owns the single contact-messages poll so
 * Dashboard and Queries share one source of truth.
 */
function AdminStateProvider({ children }) {
  ensureAdminReducers()

  const dispatch = useAppDispatch()
  const authStatus = useAppSelector(selectAuthStatus)

  useEffect(() => {
    return startAuthListener(dispatch)
  }, [dispatch])

  useEffect(() => {
    if (authStatus !== 'authenticated') return undefined

    dispatch(fetchMessages({ silent: true }))
    const interval = setInterval(() => {
      dispatch(fetchMessages({ silent: true }))
    }, POLL_INTERVAL_MS)

    return () => clearInterval(interval)
  }, [authStatus, dispatch])

  return children
}

export default AdminStateProvider
