import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ThemeProvider from '@/context/ThemeContext'
import { LoadingScreen } from '@/components/common'
import MainLayout from '@/components/layout/MainLayout'
import Home from '@/pages/Home'

// Lazy-loaded as one chunk so the public homepage never downloads the
// Supabase SDK / auth code — only /login and /admin/* pull this in.
const AdminArea = lazy(() => import('@/pages/admin/AdminArea'))

function App() {
  return (
    <ThemeProvider>
      <LoadingScreen />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <MainLayout>
                <Home />
              </MainLayout>
            }
          />
          <Route
            path="/login"
            element={
              <Suspense fallback={null}>
                <AdminArea />
              </Suspense>
            }
          />
          <Route
            path="/admin/*"
            element={
              <Suspense fallback={null}>
                <AdminArea />
              </Suspense>
            }
          />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
