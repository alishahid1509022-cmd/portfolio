import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaXmark } from 'react-icons/fa6'
import Sidebar from './Sidebar'

function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <div className="flex items-center justify-between border-b border-border-subtle px-4 py-3 lg:hidden">
        <p className="text-body-md font-semibold">Admin</p>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="flex size-9 items-center justify-center rounded-lg text-foreground-subtle hover:bg-surface-elevated"
          aria-label="Open admin menu"
        >
          <FaBars className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="lg:flex">
        <aside className="hidden w-64 shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">
          <Sidebar />
        </aside>

        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
                onClick={() => setMobileOpen(false)}
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-y-0 left-0 z-50 w-64 lg:hidden"
              >
                <div className="relative h-full">
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="absolute right-3 top-3 z-10 flex size-8 items-center justify-center rounded-lg text-foreground-subtle hover:bg-surface-elevated"
                    aria-label="Close admin menu"
                  >
                    <FaXmark className="size-4" aria-hidden="true" />
                  </button>
                  <Sidebar onNavigate={() => setMobileOpen(false)} />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
