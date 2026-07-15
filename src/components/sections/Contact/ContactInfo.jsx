import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaLocationDot } from 'react-icons/fa6'
import { Reveal } from '@/components/ui'
import { socialLinks, contactInfo } from '@/data'

const ICONS = { github: FaGithub, linkedin: FaLinkedin, email: FaEnvelope }

function ContactRow({ icon: Icon, label, value, href, index }) {
  const content = (
    <motion.div
      className="hover-lift hover-border-accent flex items-center gap-4 rounded-2xl border border-border-subtle bg-surface/60 p-4 backdrop-blur-xl"
      whileHover={{ x: 4 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border-accent bg-primary-subtle text-primary">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-caption uppercase tracking-wide text-foreground-subtle">{label}</p>
        <p className="truncate text-body-sm font-medium text-foreground">{value}</p>
      </div>
    </motion.div>
  )

  return (
    <Reveal delay={index * 0.08}>
      {href ? (
        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block">
          {content}
        </a>
      ) : (
        content
      )}
    </Reveal>
  )
}

function ContactInfo() {
  const findSocial = (id) => socialLinks.find((link) => link.id === id)
  const github = findSocial('github')
  const linkedin = findSocial('linkedin')

  return (
    <div className="flex flex-col gap-8">
      <Reveal>
        <p className="text-overline mb-3">Get In Touch</p>
        <h2 className="text-heading-xl text-balance">Let&apos;s build something great together</h2>
        <p className="text-body-lg mt-4 max-w-md text-pretty">
          Have a project in mind, an internship opportunity, or just want to say hi? My inbox is
          always open.
        </p>
      </Reveal>

      <div className="flex flex-col gap-4">
        <ContactRow
          icon={FaEnvelope}
          label="Email"
          value={contactInfo.email}
          href={`mailto:${contactInfo.email}`}
          index={0}
        />
        {linkedin && (
          <ContactRow
            icon={ICONS.linkedin}
            label="LinkedIn"
            value="Connect with me"
            href={linkedin.href}
            index={1}
          />
        )}
        {github && (
          <ContactRow
            icon={ICONS.github}
            label="GitHub"
            value="Check out my repositories"
            href={github.href}
            index={2}
          />
        )}
        <ContactRow icon={FaLocationDot} label="Location" value={contactInfo.location} index={3} />
      </div>

      <Reveal delay={0.32}>
        <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-border-accent bg-primary-subtle px-4 py-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-pulse-soft rounded-full bg-success" />
            <span className="relative inline-flex size-2 rounded-full bg-success" />
          </span>
          <span className="text-body-sm font-medium text-foreground">{contactInfo.availability}</span>
        </div>
      </Reveal>
    </div>
  )
}

export default ContactInfo
