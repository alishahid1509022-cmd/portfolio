import { memo } from 'react'
import { motion } from 'framer-motion'
import { FaCertificate, FaCalendar } from 'react-icons/fa6'
import { Card, Reveal } from '@/components/ui'
import { getTech } from '@/data'

function CertificationCard({ certification, index }) {
  const { icon: TechIcon, color } = getTech(certification.tech)

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <Card variant="default" size="lg" hover className="group h-full text-center">
        <motion.div
          className="relative mx-auto flex size-16 items-center justify-center"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="absolute inset-0 rounded-full bg-primary/15 blur-lg transition-default group-hover:bg-primary/25" aria-hidden="true" />
          <span className="relative flex size-16 items-center justify-center rounded-full border border-border-accent bg-primary-subtle text-primary">
            <FaCertificate className="size-6" aria-hidden="true" />
          </span>
          <span className="absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full border border-border-subtle bg-surface-elevated">
            <TechIcon className="size-3" style={{ color }} aria-hidden="true" />
          </span>
        </motion.div>

        <h3 className="mt-5 text-heading-sm">{certification.name}</h3>
        <p className="text-body-sm mt-2 text-foreground-muted">{certification.issuer}</p>

        <p className="mt-4 inline-flex items-center gap-1.5 text-caption text-foreground-subtle">
          <FaCalendar className="size-3" aria-hidden="true" />
          {certification.date}
        </p>
      </Card>
    </Reveal>
  )
}

export default memo(CertificationCard)
