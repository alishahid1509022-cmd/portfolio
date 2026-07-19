import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import AdminStateProvider from '@/store/AdminStateProvider'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import AdminLayout from '@/components/layout/AdminLayout'
import Login from '@/pages/Login'
import Dashboard from './Dashboard'
import Queries from './Queries'
import Chat from './Chat'

/**
 * Everything that depends on Supabase Auth (login + the protected admin
 * dashboard) lives behind this single lazy-loaded chunk, so the public
 * homepage never has to download the Supabase SDK.
 *
 * AdminStateProvider injects the auth + adminMessages Redux slices and
 * starts the Supabase listener — replacing the old AuthProvider Context.
 *
 * This component is mounted at two different outer routes in App.jsx:
 * an exact "/login" and a wildcard "/admin/*". A nested <Routes> here
 * matches against the *remaining* pathname after the outer match's
 * pathnameBase is stripped, which differs per mount point — so we
 * branch on the exact login path directly, and only use a relative
 * nested <Routes> for the "/admin/*" side.
 */
function AdminArea() {
  const location = useLocation()

  if (location.pathname === '/login') {
    return (
      <AdminStateProvider>
        <Login />
      </AdminStateProvider>
    )
  }

  return (
    <AdminStateProvider>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="queries" element={<Queries />} />
          <Route path="chat" element={<Chat />} />
        </Route>
      </Routes>
    </AdminStateProvider>
  )
}

export default AdminArea
