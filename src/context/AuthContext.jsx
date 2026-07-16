import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { AuthContext } from './auth-context'

/**
 * Tracks the Supabase Auth session and the linked `profiles` row (role).
 * Status: 'loading' -> 'authenticated' | 'unauthenticated'.
 */
function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [status, setStatus] = useState('loading')

  const loadProfile = useCallback(async (userId) => {
    if (!userId) {
      setProfile(null)
      return
    }
    const { data, error } = await supabase
      .from('profiles')
      .select('id, email, full_name, role')
      .eq('id', userId)
      .single()

    setProfile(error ? null : data)
  }, [])

  useEffect(() => {
    let active = true

    supabase.auth.getSession().then(async ({ data }) => {
      if (!active) return
      setSession(data.session)
      await loadProfile(data.session?.user?.id)
      if (active) setStatus(data.session ? 'authenticated' : 'unauthenticated')
    })

    const { data: subscription } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      if (!active) return
      setSession(nextSession)
      await loadProfile(nextSession?.user?.id)
      setStatus(nextSession ? 'authenticated' : 'unauthenticated')
    })

    return () => {
      active = false
      subscription.subscription.unsubscribe()
    }
  }, [loadProfile])

  const signIn = useCallback(async (email, password, recaptchaToken) => {
    // Routed through our own /api/login instead of calling
    // supabase.auth.signInWithPassword() directly, so every attempt goes
    // through server-side reCAPTCHA verification and IP rate limiting
    // first (see api/login.js). On success we hydrate the same client
    // session Supabase's SDK would have set up itself.
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, recaptchaToken }),
    })

    const body = await response.json().catch(() => ({}))

    if (!response.ok) {
      const error = new Error(body.error || 'Something went wrong signing you in. Please try again.')
      error.reason = body.reason
      error.retryAfterSeconds = body.retryAfterSeconds
      throw error
    }

    const { error: setSessionError } = await supabase.auth.setSession({
      access_token: body.session.access_token,
      refresh_token: body.session.refresh_token,
    })
    if (setSessionError) throw setSessionError
  }, [])

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
  }, [])

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      isAdmin: profile?.role === 'admin',
      status,
      signIn,
      signOut,
    }),
    [session, profile, status, signIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
