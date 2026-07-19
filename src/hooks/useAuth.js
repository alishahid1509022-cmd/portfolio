import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  selectAuthStatus,
  selectIsAdmin,
  selectProfile,
  selectSession,
  selectUser,
  signIn as signInThunk,
  signOut as signOutThunk,
} from '@/store/slices/authSlice'

/**
 * Compatibility hook over the Redux auth slice. Keeps the same API the
 * Login / ProtectedRoute / Sidebar / Dashboard components already expect.
 */
export function useAuth() {
  const dispatch = useAppDispatch()
  const session = useAppSelector(selectSession)
  const user = useAppSelector(selectUser)
  const profile = useAppSelector(selectProfile)
  const isAdmin = useAppSelector(selectIsAdmin)
  const status = useAppSelector(selectAuthStatus)

  const signIn = useCallback(
    async (email, password, recaptchaToken) => {
      try {
        await dispatch(signInThunk({ email, password, recaptchaToken })).unwrap()
      } catch (payload) {
        const error = new Error(
          payload?.message || 'Something went wrong signing you in. Please try again.',
        )
        error.reason = payload?.reason
        error.retryAfterSeconds = payload?.retryAfterSeconds
        throw error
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
    signIn,
    signOut,
  }
}
