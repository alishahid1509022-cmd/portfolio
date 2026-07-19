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

export const refreshAal = createAsyncThunk('auth/refreshAal', async () => {
  const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
  if (error) throw error
  return {
    currentLevel: data.currentLevel,
    nextLevel: data.nextLevel,
  }
})

export const signIn = createAsyncThunk(
  'auth/signIn',
  async ({ email, password, recaptchaToken }, { dispatch, rejectWithValue }) => {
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

    await dispatch(refreshAal())

    return {
      mfa: body.mfa || 'ok',
      factorId: body.factorId || null,
    }
  },
)

export const verifyMfa = createAsyncThunk(
  'auth/verifyMfa',
  async ({ factorId, code }, { dispatch, rejectWithValue }) => {
    let resolvedFactorId = factorId

    if (!resolvedFactorId) {
      const { data: factors, error: factorsError } = await supabase.auth.mfa.listFactors()
      if (factorsError) {
        return rejectWithValue({ message: factorsError.message, reason: 'mfa_failed' })
      }
      resolvedFactorId = factors?.totp?.[0]?.id
    }

    if (!resolvedFactorId) {
      return rejectWithValue({
        message: 'No authenticator is set up for this account.',
        reason: 'mfa_failed',
      })
    }

    const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({
      factorId: resolvedFactorId,
    })
    if (challengeError) {
      return rejectWithValue({
        message: challengeError.message || 'Could not start verification.',
        reason: 'mfa_failed',
      })
    }

    const { error: verifyError } = await supabase.auth.mfa.verify({
      factorId: resolvedFactorId,
      challengeId: challenge.id,
      code: code.trim(),
    })

    if (verifyError) {
      return rejectWithValue({
        message: 'Invalid or expired code. Please try again.',
        reason: 'mfa_invalid',
      })
    }

    await dispatch(refreshAal())
    return null
  },
)

export const startMfaEnrollment = createAsyncThunk(
  'auth/startMfaEnrollment',
  async (_, { rejectWithValue }) => {
    // Remove leftover unverified factors so enroll always starts clean.
    const { data: factors } = await supabase.auth.mfa.listFactors()
    const unverified = (factors?.all || []).filter((factor) => factor.status !== 'verified')
    await Promise.all(
      unverified.map((factor) => supabase.auth.mfa.unenroll({ factorId: factor.id })),
    )

    const { data, error } = await supabase.auth.mfa.enroll({
      factorType: 'totp',
      friendlyName: 'Admin authenticator',
    })

    if (error) {
      return rejectWithValue({
        message: error.message || 'Could not start authenticator setup.',
        reason: 'mfa_failed',
      })
    }

    return {
      factorId: data.id,
      qrCode: data.totp.qr_code,
      secret: data.totp.secret,
    }
  },
)

export const confirmMfaEnrollment = createAsyncThunk(
  'auth/confirmMfaEnrollment',
  async ({ factorId, code }, { dispatch, rejectWithValue }) => {
    const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({
      factorId,
    })
    if (challengeError) {
      return rejectWithValue({
        message: challengeError.message || 'Could not verify the code.',
        reason: 'mfa_failed',
      })
    }

    const { error: verifyError } = await supabase.auth.mfa.verify({
      factorId,
      challengeId: challenge.id,
      code: code.trim(),
    })

    if (verifyError) {
      return rejectWithValue({
        message: 'Invalid or expired code. Please try again.',
        reason: 'mfa_invalid',
      })
    }

    await dispatch(refreshAal())
    return null
  },
)

/**
 * Disables 2FA after confirming a current authenticator code, then unenrolls
 * every verified TOTP factor on the account.
 */
export const disableMfa = createAsyncThunk(
  'auth/disableMfa',
  async ({ code }, { dispatch, rejectWithValue }) => {
    const { data: factors, error: factorsError } = await supabase.auth.mfa.listFactors()
    if (factorsError) {
      return rejectWithValue({ message: factorsError.message, reason: 'mfa_failed' })
    }

    const verified = factors?.totp || []
    if (verified.length === 0) {
      await dispatch(refreshAal())
      return null
    }

    const factorId = verified[0].id
    const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({
      factorId,
    })
    if (challengeError) {
      return rejectWithValue({
        message: challengeError.message || 'Could not verify the code.',
        reason: 'mfa_failed',
      })
    }

    const { error: verifyError } = await supabase.auth.mfa.verify({
      factorId,
      challengeId: challenge.id,
      code: code.trim(),
    })
    if (verifyError) {
      return rejectWithValue({
        message: 'Invalid or expired code. Please try again.',
        reason: 'mfa_invalid',
      })
    }

    const { data: latest } = await supabase.auth.mfa.listFactors()
    const toRemove = [...(latest?.totp || []), ...(latest?.all || [])].filter(
      (factor, index, arr) => arr.findIndex((item) => item.id === factor.id) === index,
    )

    for (const factor of toRemove) {
      const { error } = await supabase.auth.mfa.unenroll({ factorId: factor.id })
      if (error) {
        return rejectWithValue({
          message: error.message || 'Could not disable 2FA.',
          reason: 'mfa_failed',
        })
      }
    }

    await dispatch(refreshAal())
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
    aal: {
      currentLevel: null,
      nextLevel: null,
    },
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
    setAal(state, action) {
      state.aal = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadProfile.fulfilled, (state, action) => {
        state.profile = action.payload
      })
      .addCase(refreshAal.fulfilled, (state, action) => {
        state.aal = action.payload
      })
      .addCase(signOut.fulfilled, (state) => {
        state.session = null
        state.profile = null
        state.status = 'unauthenticated'
        state.aal = { currentLevel: null, nextLevel: null }
      })
  },
})

export const { setSession, setProfile, setAuthStatus, setAal } = authSlice.actions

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
    if (data.session) {
      await dispatch(refreshAal())
    }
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
      await dispatch(refreshAal())
    } else {
      dispatch(setProfile(null))
      dispatch(setAal({ currentLevel: null, nextLevel: null }))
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
export const selectAal = (state) => state.auth?.aal ?? { currentLevel: null, nextLevel: null }
/** True when the account has MFA enrolled (must complete a TOTP challenge). */
export const selectMfaEnabled = (state) => state.auth?.aal?.nextLevel === 'aal2'
/** True when MFA is either off, or already satisfied for this session. */
export const selectIsMfaSatisfied = (state) => {
  const aal = state.auth?.aal
  if (!aal?.nextLevel) return true
  if (aal.nextLevel !== 'aal2') return true
  return aal.currentLevel === 'aal2'
}
export const selectIsMfaVerified = (state) => state.auth?.aal?.currentLevel === 'aal2'

export default authSlice.reducer
