import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp, FaHeart } from 'react-icons/fa6'
import { cn, scrollToTop } from '@/utils'
import { Reveal } from '@/components/ui'
import { profile, socialLinks, navLinks, siteConfig } from '@/data'
import { NavbarLogo } from '@/components/layout/Navbar'

const ICONS = { github: FaGithub, linkedin: FaLinkedin, email: FaEnvelope }

function FooterSocialIcon({ link, index }) {
  const Icon = ICONS[link.icon]
  const isExternal = link.href.startsWith('http')

  return (
    <motion.a
      href={link.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={link.label}
      className="hover-border-accent flex size-10 items-center justify-center rounded-full border border-border bg-surface-elevated text-foreground-muted transition-default hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, boxShadow: 'var(--shadow-glow-sm)' }}
      whileTap={{ scale: 0.94 }}
    >
      {Icon && <Icon className="size-4" />}
    </motion.a>
  )
}

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border-subtle" aria-label="Footer">
      <div className="container-app py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <Reveal>
            <NavbarLogo href="#home" text={siteConfig.name} monogram={profile.initials} />
            <p className="text-body-sm mt-4 max-w-sm text-foreground-muted">{profile.tagline}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-overline mb-4">Navigate</p>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault()
                        document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }}
                      className="link-underline text-body-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="text-overline mb-4">Connect</p>
            <div className="flex items-center gap-3">
              {socialLinks.map((link, index) => (
                <FooterSocialIcon key={link.id} link={link} index={index} />
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 border-t border-border-subtle pt-8 sm:flex-row sm:justify-between">
          <p className="flex items-center gap-1.5 text-caption text-foreground-subtle">
            &copy; {year} {profile.name}. Designed &amp; developed by {profile.name} with
            <FaHeart className="size-3 text-primary" aria-hidden="true" />
          </p>

          <button
            type="button"
            onClick={() => scrollToTop()}
            className={cn(
              'group inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-caption font-medium text-foreground-muted transition-default hover:border-border-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
            )}
          >
            Back to top
            <FaArrowUp className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
