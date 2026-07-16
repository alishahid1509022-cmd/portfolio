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
 * Guards admin routes: requires an authenticated Supabase session AND a
 * linked `profiles` row with role === 'admin'. Anything else bounces to
 * /login (a signed-in-but-non-admin user is signed out defensively, since
 * this project intentionally only ever has one admin account).
 */
function ProtectedRoute({ children }) {
  const { status, isAdmin, signOut } = useAuth()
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

  return children
}

export default ProtectedRoute
