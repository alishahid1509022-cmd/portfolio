import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import AuthProvider from '@/context/AuthContext'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import AdminLayout from '@/components/layout/AdminLayout'
import Login from '@/pages/Login'
import Dashboard from './Dashboard'
import Queries from './Queries'

/**
 * Everything that depends on Supabase Auth (login + the protected admin
 * dashboard) lives behind this single lazy-loaded chunk, so the public
 * homepage never has to download the Supabase SDK.
 *
 * This component is mounted at two different outer routes in App.jsx:
 * an exact "/login" and a wildcard "/admin/*". A nested <Routes> here
 * matches against the *remaining* pathname after the outer match's
 * pathnameBase is stripped ("/login" -> "/admin" respectively), which
 * differs per mount point — so a single shared <Routes> tree with
 * absolute paths ("/login", "/admin") can never match both. Instead we
 * branch on the exact login path directly, and only use a (correctly
 * relative) nested <Routes> for the "/admin/*" side.
 */
function AdminArea() {
  const location = useLocation()

  if (location.pathname === '/login') {
    return (
      <AuthProvider>
        <Login />
      </AuthProvider>
    )
  }

  return (
    <AuthProvider>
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
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default AdminArea
