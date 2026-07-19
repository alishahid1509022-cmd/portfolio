import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils'
import { ScrollProgressBar, BackToTop, CustomCursor } from '@/components/common'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

// Lazy widgets: chat pulls Supabase; AI assistant hits /api/ai-assistant.
const ChatWidget = lazy(() => import('@/components/chat/ChatWidget'))
const AiAssistantWidget = lazy(() => import('@/components/ai/AiAssistantWidget'))

function MainLayout({ children, className, navbarProps }) {
  return (
    <div className={cn('flex min-h-screen flex-col', className)}>
      <a
        href="#main-content"
        className="sr-only-focusable fixed left-4 top-4 z-[100] rounded-lg bg-primary px-4 py-2 text-body-sm font-medium text-primary-foreground"
      >
        Skip to main content
      </a>

      <motion.div
        className="pointer-events-none fixed inset-0 -z-10 bg-background"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-primary-subtle)_0%,_transparent_55%)]" />
      </motion.div>

      <ScrollProgressBar />
      <CustomCursor />
      <Navbar {...navbarProps} />

      <main id="main-content" className="flex-1 pt-[4.5rem]">{children}</main>

      <Footer />
      <BackToTop />
      <Suspense fallback={null}>
        <AiAssistantWidget />
      </Suspense>
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
    </div>
  )
}

export default MainLayout
