import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FaEnvelopeOpenText,
  FaClock,
  FaCircleCheck,
  FaCircleExclamation,
  FaArrowRight,
} from 'react-icons/fa6'
import { Card } from '@/components/ui'
import { useAdminMessages } from '@/hooks/useAdminMessages'
import { useAuth } from '@/hooks/useAuth'
import MfaSettingsCard from '@/components/auth/MfaSettingsCard'

function formatDate(isoString) {
  try {
    return new Date(isoString).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  } catch {
    return isoString
  }
}

function StatCard({ label, value, icon: Icon, tone, index }) {
  const toneClasses = {
    primary: 'bg-primary-subtle text-primary',
    warning: 'bg-warning-muted text-warning',
    success: 'bg-success-muted text-success',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card className="p-5 sm:p-6">
        <div className={`flex size-10 items-center justify-center rounded-xl ${toneClasses[tone]}`}>
          <Icon className="size-4" aria-hidden="true" />
        </div>
        <p className="text-heading-lg mt-4">{value}</p>
        <p className="text-body-sm mt-1 text-foreground-subtle">{label}</p>
      </Card>
    </motion.div>
  )
}

function Dashboard() {
  const { profile } = useAuth()
  const { messages, error, refresh } = useAdminMessages()

  useEffect(() => {
    document.title = 'Admin Dashboard'
  }, [])

  const stats = useMemo(() => {
    if (!messages) return null
    const total = messages.length
    const pending = messages.filter((message) => message.status === 'pending').length
    const resolved = messages.filter((message) => message.status === 'resolved').length
    const recent = messages.slice(0, 5)
    return { total, pending, resolved, recent }
  }, [messages])

  return (
    <div className="container-app section-padding-sm">
      <div>
        <p className="text-overline mb-2">Overview</p>
        <h1 className="text-heading-lg">Welcome back{profile?.full_name ? `, ${profile.full_name}` : ''}</h1>
        <p className="text-body-sm mt-2 text-foreground-subtle">
          A snapshot of your portfolio&apos;s contact activity.
        </p>
      </div>

      {error && (
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-error/30 bg-error-muted px-4 py-3 text-error">
          <FaCircleExclamation className="size-4 shrink-0" aria-hidden="true" />
          <p className="text-body-sm font-medium">{error}</p>
          <button type="button" onClick={() => refresh()} className="ml-auto text-body-sm font-semibold underline">
            Retry
          </button>
        </div>
      )}

      {!stats ? (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3" aria-hidden="true">
          {[0, 1, 2].map((key) => (
            <div key={key} className="h-32 animate-pulse rounded-2xl bg-surface-elevated" />
          ))}
        </div>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard label="Total contacts" value={stats.total} icon={FaEnvelopeOpenText} tone="primary" index={0} />
            <StatCard label="Pending / unresponded" value={stats.pending} icon={FaClock} tone="warning" index={1} />
            <StatCard label="Resolved / completed" value={stats.resolved} icon={FaCircleCheck} tone="success" index={2} />
          </div>

          <div className="mt-10">
            <MfaSettingsCard />
          </div>

          <div className="mt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-heading-sm">Recent contacts</h2>
              <Link
                to="/admin/queries"
                className="text-body-sm inline-flex items-center gap-1.5 text-primary transition-colors hover:text-primary-hover"
              >
                View all
                <FaArrowRight className="size-3" aria-hidden="true" />
              </Link>
            </div>

            {stats.recent.length === 0 ? (
              <div className="surface-card mt-4 flex flex-col items-center gap-3 py-14 text-center">
                <FaEnvelopeOpenText className="size-8 text-foreground-subtle" aria-hidden="true" />
                <p className="text-body-md text-foreground-subtle">No messages yet.</p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {stats.recent.map((message) => (
                  <Card key={message.id} size="none" className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
                    <div className="min-w-0">
                      <p className="text-body-sm font-semibold text-foreground">{message.name}</p>
                      <p className="text-body-sm truncate text-foreground-subtle">{message.subject}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-caption rounded-full px-2.5 py-1 font-medium ${
                          message.status === 'resolved'
                            ? 'bg-success-muted text-success'
                            : 'bg-warning-muted text-warning'
                        }`}
                      >
                        {message.status === 'resolved' ? 'Resolved' : 'Pending'}
                      </span>
                      <span className="text-caption whitespace-nowrap text-foreground-subtle">
                        {formatDate(message.createdAt)}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Dashboard
