import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

function FullScreenSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="size-8 animate-spin rounded-full border-2 border-border-strong border-t-primary" />
    </div>
  )
}

/**
 * Guards admin routes: requires an authenticated admin session. If 2FA is
 * enabled on the account, the session must also be MFA-verified (AAL2).
 */
function ProtectedRoute({ children }) {
  const { status, isAdmin, isMfaSatisfied, signOut } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return <FullScreenSpinner />
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (!isAdmin) {
    signOut()
    return <Navigate to="/login" state={{ from: location, reason: 'not-admin' }} replace />
  }

  if (!isMfaSatisfied) {
    return <Navigate to="/login" state={{ from: location, reason: 'mfa' }} replace />
  }

  return children
}

export default ProtectedRoute
