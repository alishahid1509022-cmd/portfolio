import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  confirmMfaEnrollment,
  disableMfa,
  selectAal,
  selectAuthStatus,
  selectIsAdmin,
  selectIsMfaSatisfied,
  selectIsMfaVerified,
  selectMfaEnabled,
  selectProfile,
  selectSession,
  selectUser,
  signIn as signInThunk,
  signOut as signOutThunk,
  startMfaEnrollment,
  verifyMfa,
} from '@/store/slices/authSlice'

function toAuthError(payload) {
  const error = new Error(
    payload?.message || 'Something went wrong signing you in. Please try again.',
  )
  error.reason = payload?.reason
  error.retryAfterSeconds = payload?.retryAfterSeconds
  return error
}

/**
 * Compatibility hook over the Redux auth slice, including MFA helpers.
 */
export function useAuth() {
  const dispatch = useAppDispatch()
  const session = useAppSelector(selectSession)
  const user = useAppSelector(selectUser)
  const profile = useAppSelector(selectProfile)
  const isAdmin = useAppSelector(selectIsAdmin)
  const status = useAppSelector(selectAuthStatus)
  const aal = useAppSelector(selectAal)
  const isMfaVerified = useAppSelector(selectIsMfaVerified)
  const mfaEnabled = useAppSelector(selectMfaEnabled)
  const isMfaSatisfied = useAppSelector(selectIsMfaSatisfied)

  const signIn = useCallback(
    async (email, password, recaptchaToken) => {
      try {
        return await dispatch(signInThunk({ email, password, recaptchaToken })).unwrap()
      } catch (payload) {
        throw toAuthError(payload)
      }
    },
    [dispatch],
  )

  const completeMfa = useCallback(
    async (factorId, code) => {
      try {
        await dispatch(verifyMfa({ factorId, code })).unwrap()
      } catch (payload) {
        throw toAuthError(payload)
      }
    },
    [dispatch],
  )

  const beginMfaEnrollment = useCallback(async () => {
    try {
      return await dispatch(startMfaEnrollment()).unwrap()
    } catch (payload) {
      throw toAuthError(payload)
    }
  }, [dispatch])

  const finishMfaEnrollment = useCallback(
    async (factorId, code) => {
      try {
        await dispatch(confirmMfaEnrollment({ factorId, code })).unwrap()
      } catch (payload) {
        throw toAuthError(payload)
      }
    },
    [dispatch],
  )

  const turnOffMfa = useCallback(
    async (code) => {
      try {
        await dispatch(disableMfa({ code })).unwrap()
      } catch (payload) {
        throw toAuthError(payload)
      }
    },
    [dispatch],
  )

  const signOut = useCallback(async () => {
    await dispatch(signOutThunk()).unwrap()
  }, [dispatch])

  return {
    session,
    user,
    profile,
    isAdmin,
    status,
    aal,
    isMfaVerified,
    mfaEnabled,
    isMfaSatisfied,
    signIn,
    completeMfa,
    beginMfaEnrollment,
    finishMfaEnrollment,
    turnOffMfa,
    signOut,
  }
}
