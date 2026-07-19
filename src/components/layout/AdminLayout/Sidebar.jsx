import { NavLink } from 'react-router-dom'
import {
  FaGauge,
  FaEnvelopeOpenText,
  FaComments,
  FaRightFromBracket,
  FaArrowLeft,
} from 'react-icons/fa6'
import { cn } from '@/utils'
import { useAuth } from '@/hooks/useAuth'

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: FaGauge },
  { to: '/admin/queries', label: 'Contact Queries', icon: FaEnvelopeOpenText },
  { to: '/admin/chat', label: 'Live Chat', icon: FaComments },
]

function Sidebar({ onNavigate }) {
  const { profile, signOut } = useAuth()

  return (
    <div className="flex h-full flex-col border-r border-border-subtle bg-surface p-5">
      <div>
        <p className="text-overline">Admin</p>
        <p className="text-body-md mt-1 truncate font-semibold text-foreground">
          {profile?.full_name || profile?.email || 'Admin'}
        </p>
      </div>

      <nav className="mt-8 flex flex-1 flex-col gap-1.5" aria-label="Admin navigation">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-body-sm font-medium transition-default',
                isActive
                  ? 'bg-primary-subtle text-primary'
                  : 'text-foreground-subtle hover:bg-surface-elevated hover:text-foreground',
              )
            }
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="flex flex-col gap-1.5 border-t border-border-subtle pt-4">
        <a
          href="/"
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-body-sm font-medium text-foreground-subtle transition-default hover:bg-surface-elevated hover:text-foreground"
        >
          <FaArrowLeft className="size-4" aria-hidden="true" />
          Back to site
        </a>
        <button
          type="button"
          onClick={signOut}
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-body-sm font-medium text-foreground-subtle transition-default hover:bg-error-muted hover:text-error"
        >
          <FaRightFromBracket className="size-4" aria-hidden="true" />
          Log out
        </button>
      </div>
    </div>
  )
}

export default Sidebar
