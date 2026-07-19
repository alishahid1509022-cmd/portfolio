import { lazy, Suspense } from 'react'
import { Provider } from 'react-redux'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { store } from '@/store'
import ThemeSync from '@/store/ThemeSync'
import { LoadingScreen } from '@/components/common'
import MainLayout from '@/components/layout/MainLayout'
import Home from '@/pages/Home'

// Lazy-loaded as one chunk so the public homepage never downloads the
// Supabase SDK / auth code — only /login and /admin/* pull this in.
const AdminArea = lazy(() => import('@/pages/admin/AdminArea'))

function App() {
  return (
    <Provider store={store}>
      <ThemeSync />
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
    </Provider>
  )
}

export default App
