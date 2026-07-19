import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { supabase } from '@/lib/supabaseClient'

/**
 * Admin-only slice. Imported exclusively through injectAdminReducers so the
 * public homepage never pulls in the Supabase SDK.
 */
export const loadProfile = createAsyncThunk('auth/loadProfile', async (userId) => {
  if (!userId) return null

  const { data, error } = await supabase
    .from('profiles')
    .select('id, email, full_name, role')
    .eq('id', userId)
    .single()

  return error ? null : data
})

export const signIn = createAsyncThunk(
  'auth/signIn',
  async ({ email, password, recaptchaToken }, { rejectWithValue }) => {
    // Routed through /api/login so every attempt goes through server-side
    // reCAPTCHA verification and IP rate limiting first.
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, recaptchaToken }),
    })

    const body = await response.json().catch(() => ({}))

    if (!response.ok) {
      return rejectWithValue({
        message: body.error || 'Something went wrong signing you in. Please try again.',
        reason: body.reason,
        retryAfterSeconds: body.retryAfterSeconds,
      })
    }

    const { error: setSessionError } = await supabase.auth.setSession({
      access_token: body.session.access_token,
      refresh_token: body.session.refresh_token,
    })

    if (setSessionError) {
      return rejectWithValue({ message: setSessionError.message })
    }

    return null
  },
)

export const signOut = createAsyncThunk('auth/signOut', async () => {
  await supabase.auth.signOut()
})

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    session: null,
    profile: null,
    status: 'loading',
  },
  reducers: {
    setSession(state, action) {
      state.session = action.payload
    },
    setProfile(state, action) {
      state.profile = action.payload
    },
    setAuthStatus(state, action) {
      state.status = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadProfile.fulfilled, (state, action) => {
      state.profile = action.payload
    })
  },
})

export const { setSession, setProfile, setAuthStatus } = authSlice.actions

/**
 * Boots the Supabase session listener and hydrates auth state into the store.
 * Returns an unsubscribe function for cleanup.
 */
export function startAuthListener(dispatch) {
  let active = true

  supabase.auth.getSession().then(async ({ data }) => {
    if (!active) return
    dispatch(setSession(data.session))
    await dispatch(loadProfile(data.session?.user?.id))
    if (active) {
      dispatch(setAuthStatus(data.session ? 'authenticated' : 'unauthenticated'))
    }
  })

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
    if (!active) return
    dispatch(setSession(nextSession))
    if (nextSession?.user?.id) {
      await dispatch(loadProfile(nextSession.user.id))
    } else {
      dispatch(setProfile(null))
    }
    dispatch(setAuthStatus(nextSession ? 'authenticated' : 'unauthenticated'))
  })

  return () => {
    active = false
    subscription.unsubscribe()
  }
}

export const selectSession = (state) => state.auth?.session ?? null
export const selectProfile = (state) => state.auth?.profile ?? null
export const selectAuthStatus = (state) => state.auth?.status ?? 'loading'
export const selectUser = (state) => state.auth?.session?.user ?? null
export const selectIsAdmin = (state) => state.auth?.profile?.role === 'admin'

export default authSlice.reducer
