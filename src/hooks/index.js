import { useScrolled } from './useScrolled'
import { useScrollSpy } from './useScrollSpy'
import { useLockBodyScroll } from './useLockBodyScroll'
import { useTypewriter } from './useTypewriter'
import { useCountUp } from './useCountUp'
import { useContactForm } from './useContactForm'
import { useTheme } from './useTheme'

// NOTE: useAuth/useAdminMessages are intentionally NOT re-exported here.
// This barrel is imported by public-site components (Navbar, ThemeToggle,
// etc.). Those hooks pull in the admin Redux slices, which import the
// Supabase SDK at module-eval time. Adding them here would make bundlers
// include Supabase in the public homepage's eager chunk. Import them
// directly instead: '@/hooks/useAuth' and '@/hooks/useAdminMessages'
// (only done from admin/login-only pages).

export {
  useScrolled,
  useScrollSpy,
  useLockBodyScroll,
  useTypewriter,
  useCountUp,
  useContactForm,
  useTheme,
}
