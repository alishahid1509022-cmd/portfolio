import { useCallback, useId, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils'
import { useLockBodyScroll, useScrollSpy, useScrolled } from '@/hooks'
import { navLinks, resumeConfig, siteConfig } from '@/data'
import { buttonClass } from '@/components/ui/button.variants'
import { ThemeToggle } from '@/components/ui'
import NavbarLogo from './NavbarLogo'
import NavLinkItem from './NavLinkItem'
import MobileMenu from './MobileMenu'

const SCROLL_OFFSET = 72 // matches navbar height (4.5rem)
const SCROLL_BLUR_THRESHOLD = 24

function HamburgerButton({ open, onToggle, controlsId }) {
  return (
    <motion.button
      type="button"
      className="relative flex size-10 items-center justify-center rounded-lg border border-border bg-surface/50 text-foreground transition-default hover:border-border-strong hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={controlsId}
      aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      whileTap={{ scale: 0.95 }}
    >
      <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
      <span className="flex w-5 flex-col items-center justify-center gap-1.5" aria-hidden="true">
        <motion.span
          className="block h-px w-5 origin-center bg-current"
          animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.span
          className="block h-px w-5 bg-current"
          animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.2 }}
        />
        <motion.span
          className="block h-px w-5 origin-center bg-current"
          animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
      </span>
    </motion.button>
  )
}

function Navbar({
  links = navLinks,
  resume = resumeConfig,
  logoText = siteConfig.name,
  logoHref = '#home',
  logoMonogram,
  activeSection: controlledActiveSection,
  enableScrollSpy = true,
  scrollOffset = SCROLL_OFFSET,
  blurThreshold = SCROLL_BLUR_THRESHOLD,
  className,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const mobileMenuId = useId()
  const scrolled = useScrolled(blurThreshold)

  const sectionIds = useMemo(() => links.map((link) => link.id), [links])
  const [spyActiveSection, setActiveSection] = useScrollSpy(sectionIds, { offset: scrollOffset })
  const activeSection = controlledActiveSection ?? (enableScrollSpy ? spyActiveSection : '')

  useLockBodyScroll(mobileOpen)

  const handleNavigate = useCallback((event, link) => {
    if (!link.href.startsWith('#')) return

    event.preventDefault()
    const target = document.querySelector(link.href)

    if (target) {
      setActiveSection(link.id)
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', link.href)
    }
  }, [setActiveSection])

  const closeMobile = useCallback(() => setMobileOpen(false), [])
  const toggleMobile = useCallback(() => setMobileOpen((prev) => !prev), [])

  return (
    <>
      <motion.header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-default',
          scrolled
            ? 'border-b border-border-subtle bg-background/75 shadow-sm backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-transparent',
          className,
        )}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container-app flex h-[4.5rem] items-center justify-between gap-4">
          <NavbarLogo
            href={logoHref}
            text={logoText}
            monogram={logoMonogram}
          />

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Primary navigation"
          >
            <ul className="flex items-center gap-6">
              {links.map((link) => (
                <li key={link.id}>
                  <NavLinkItem
                    link={link}
                    isActive={activeSection === link.id}
                    onNavigate={handleNavigate}
                  />
                </li>
              ))}
            </ul>

            <ThemeToggle />

            <motion.a
              href={resume.href}
              download={resume.download || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass({ variant: 'primary', size: 'sm' })}
              whileHover={{ scale: 1.03, boxShadow: 'var(--shadow-glow-sm)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {resume.label}
            </motion.a>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <HamburgerButton
              open={mobileOpen}
              onToggle={toggleMobile}
              controlsId={mobileMenuId}
            />
          </div>
        </div>
      </motion.header>

      <MobileMenu
        id={mobileMenuId}
        open={mobileOpen}
        links={links}
        activeSection={activeSection}
        resume={resume}
        onNavigate={handleNavigate}
        onClose={closeMobile}
      />
    </>
  )
}

export default Navbar
