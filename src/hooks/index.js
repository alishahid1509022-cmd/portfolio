import { useScrolled } from './useScrolled'
import { useScrollSpy } from './useScrollSpy'
import { useLockBodyScroll } from './useLockBodyScroll'
import { useTypewriter } from './useTypewriter'
import { useCountUp } from './useCountUp'
import { useContactForm } from './useContactForm'
import { useTheme } from './useTheme'

// NOTE: useAuth/useAdminMessages are intentionally NOT re-exported here.
// This barrel is imported by public-site components (Navbar, ThemeToggle,
// etc.), and those hooks pull in the Supabase SDK at module-eval time
// (supabaseClient.js calls createClient() at the top level). Adding them
// here would make bundlers include Supabase in the public homepage's
// eager chunk. Import them directly instead: '@/hooks/useAuth' and
// '@/hooks/useAdminMessages' (only done from admin/login-only pages).

export {
  useScrolled,
  useScrollSpy,
  useLockBodyScroll,
  useTypewriter,
  useCountUp,
  useContactForm,
  useTheme,
}
