import { motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa6'
import { Reveal } from '@/components/ui'
import { buttonClass } from '@/components/ui/button.variants'
import { scrollToSection } from '@/utils'

function CTA() {
  return (
    <section
      id="work-together"
      className="container-app section-padding-sm scroll-mt-[4.5rem] border-t border-border-subtle"
      aria-label="Let's Work Together"
    >
      <div className="relative overflow-hidden rounded-3xl border border-border-accent bg-gradient-to-br from-primary-subtle via-surface to-surface px-6 py-16 text-center sm:px-12 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at 20% 20%, var(--color-primary-muted) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, var(--color-accent-muted) 0%, transparent 50%)',
          }}
          aria-hidden="true"
        />

        <Reveal className="relative">
          <p className="text-overline mb-4">Open To Opportunities</p>
          <h2 className="text-display-lg mx-auto max-w-2xl text-balance">
            Let&apos;s Work Together
          </h2>
          <p className="text-body-lg mx-auto mt-5 max-w-xl text-pretty">
            I&apos;m always excited to collaborate on ambitious projects, internships, or teams
            looking for a full-stack developer who cares about craft. Let&apos;s build something
            people love.
          </p>

          <motion.button
            type="button"
            onClick={() => scrollToSection('contact')}
            className={buttonClass({ variant: 'primary', size: 'lg', className: 'mt-9 group' })}
            whileHover={{ scale: 1.05, boxShadow: 'var(--shadow-glow)' }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            Get In Touch
            <FaArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
        </Reveal>
      </div>
    </section>
  )
}

export default CTA
