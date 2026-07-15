import ThemeProvider from '@/context/ThemeContext'
import { LoadingScreen } from '@/components/common'
import MainLayout from '@/components/layout/MainLayout'
import Home from '@/pages/Home'

function App() {
  return (
    <ThemeProvider>
      <LoadingScreen />
      <MainLayout>
        <Home />
      </MainLayout>
    </ThemeProvider>
  )
}

export default App
