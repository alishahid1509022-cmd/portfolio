import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaEnvelopeOpenText,
  FaCircleExclamation,
  FaArrowRotateRight,
  FaCheck,
  FaRotateLeft,
} from 'react-icons/fa6'
import { Card, Button } from '@/components/ui'
import { useAdminMessages } from '@/hooks/useAdminMessages'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'resolved', label: 'Resolved' },
]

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

function QueryCard({ message, index, onToggleStatus, updating }) {
  const isResolved = message.status === 'resolved'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.3), ease: [0.16, 1, 0.3, 1] }}
    >
      <Card size="none" className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <p className="text-body-md font-semibold text-foreground">{message.name}</p>
              <span
                className={`text-caption rounded-full px-2.5 py-0.5 font-medium ${
                  isResolved ? 'bg-success-muted text-success' : 'bg-warning-muted text-warning'
                }`}
              >
                {isResolved ? 'Resolved' : 'Pending'}
              </span>
            </div>
            <a
              href={`mailto:${message.email}`}
              className="text-body-sm text-primary transition-colors hover:text-primary-hover"
            >
              {message.email}
            </a>
          </div>
          <span className="text-caption whitespace-nowrap text-foreground-subtle">
            {formatDate(message.createdAt)}
          </span>
        </div>

        <p className="text-body-sm mt-4 font-medium text-foreground">{message.subject}</p>
        <p className="text-body-sm mt-1.5 whitespace-pre-wrap text-foreground-subtle">
          {message.message}
        </p>

        <div className="mt-5 flex justify-end">
          <Button
            variant={isResolved ? 'secondary' : 'primary'}
            size="sm"
            loading={updating}
            onClick={() => onToggleStatus(message.id, isResolved ? 'pending' : 'resolved')}
          >
            {isResolved ? <FaRotateLeft className="size-3.5" /> : <FaCheck className="size-3.5" />}
            {isResolved ? 'Mark as pending' : 'Mark as resolved'}
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}

function Queries() {
  const { messages, error, refreshing, refresh, setStatus } = useAdminMessages()
  const [filter, setFilter] = useState('all')
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    document.title = 'Contact Queries'
  }, [])

  const filtered = useMemo(() => {
    if (!messages) return null
    if (filter === 'all') return messages
    return messages.filter((message) => message.status === filter)
  }, [messages, filter])

  const handleToggle = async (id, nextStatus) => {
    setUpdatingId(id)
    try {
      await setStatus(id, nextStatus)
    } catch {
      // errors already surfaced via the hook's error state on next refresh
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="container-app section-padding-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-overline mb-2">Manage</p>
          <h1 className="text-heading-lg">Contact queries</h1>
          <p className="text-body-sm mt-2 text-foreground-subtle">
            Every message submitted through the portfolio&apos;s contact form.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={() => refresh()} loading={refreshing}>
          <FaArrowRotateRight className="size-3.5" />
          Refresh
        </Button>
      </div>

      <div className="mt-6 flex gap-2">
        {FILTERS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setFilter(id)}
            className={`text-body-sm rounded-full px-4 py-1.5 font-medium transition-default ${
              filter === id
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface-elevated text-foreground-subtle hover:text-foreground'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {error && (
        <div className="mt-6 flex items-center gap-3 rounded-xl border border-error/30 bg-error-muted px-4 py-3 text-error">
          <FaCircleExclamation className="size-4 shrink-0" aria-hidden="true" />
          <p className="text-body-sm font-medium">{error}</p>
        </div>
      )}

      <div className="mt-6">
        <AnimatePresence mode="wait">
          {filtered === null ? (
            <div className="space-y-4" aria-hidden="true">
              {[0, 1, 2].map((key) => (
                <div key={key} className="h-36 animate-pulse rounded-2xl bg-surface-elevated" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="surface-card flex flex-col items-center gap-3 py-16 text-center">
              <FaEnvelopeOpenText className="size-8 text-foreground-subtle" aria-hidden="true" />
              <p className="text-body-md text-foreground-subtle">No messages here yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((message, index) => (
                <QueryCard
                  key={message.id}
                  message={message}
                  index={index}
                  onToggleStatus={handleToggle}
                  updating={updatingId === message.id}
                />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Queries
