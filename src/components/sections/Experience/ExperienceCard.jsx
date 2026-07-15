import { memo } from 'react'
import { motion } from 'framer-motion'
import { FaBuilding, FaLocationDot } from 'react-icons/fa6'
import { Card, Badge, Reveal, TechBadge } from '@/components/ui'

function ExperienceCard({ experience, index, isLast }) {
  return (
    <li className="relative flex gap-6 pb-14 last:pb-0 sm:gap-8">
      <div className="relative flex flex-col items-center">
        <motion.span
          className="relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full border border-border-accent bg-primary-subtle text-primary shadow-glow-sm sm:size-14"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-display text-sm font-semibold sm:text-base">
            {experience.companyInitials}
          </span>
        </motion.span>

        {!isLast && (
          <motion.span
            className="mt-1 w-px flex-1 origin-top bg-gradient-to-b from-border-accent via-border to-transparent"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          />
        )}
      </div>

      <Reveal delay={index * 0.08} className="min-w-0 flex-1">
        <Card variant="default" size="lg" hover>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-heading-sm">{experience.role}</h3>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm text-foreground-muted">
                <span className="inline-flex items-center gap-1.5">
                  <FaBuilding className="size-3.5 text-primary" aria-hidden="true" />
                  {experience.company}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <FaLocationDot className="size-3.5 text-foreground-subtle" aria-hidden="true" />
                  {experience.location}
                </span>
              </p>
            </div>

            <Badge variant="primary" size="sm">{experience.period}</Badge>
          </div>

          <ul className="mt-5 flex flex-col gap-2.5" aria-label={`Responsibilities at ${experience.company}`}>
            {experience.responsibilities.map((responsibility) => (
              <li key={responsibility} className="flex items-start gap-2.5 text-body-sm text-foreground-muted">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {responsibility}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {experience.stack.map((techKey) => (
              <TechBadge key={techKey} techKey={techKey} size="md" />
            ))}
          </div>
        </Card>
      </Reveal>
    </li>
  )
}

export default memo(ExperienceCard)
