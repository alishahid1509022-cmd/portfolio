import { memo } from 'react'
import { motion } from 'framer-motion'
import { FaRocket, FaCode, FaGithub, FaBriefcase, FaGraduationCap } from 'react-icons/fa6'
import { useCountUp } from '@/hooks'

const ICONS = {
  rocket: FaRocket,
  code: FaCode,
  github: FaGithub,
  briefcase: FaBriefcase,
  graduation: FaGraduationCap,
}

function StatCard({ stat, index }) {
  const [ref, value] = useCountUp(stat.value, { duration: 1.5 })
  const Icon = ICONS[stat.icon]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="hover-border-accent flex flex-col items-center gap-3 rounded-2xl border border-border-subtle bg-surface/60 p-6 text-center backdrop-blur-xl transition-default"
    >
      <span className="flex size-11 items-center justify-center rounded-xl border border-border-accent bg-primary-subtle text-primary">
        {Icon && <Icon className="size-[1.125rem]" aria-hidden="true" />}
      </span>

      <p className="font-display text-3xl font-semibold text-gradient sm:text-4xl">
        {stat.displayValue ?? `${value}${stat.suffix ?? ''}`}
      </p>
      <p className="text-caption uppercase tracking-wide text-foreground-subtle">{stat.label}</p>
    </motion.div>
  )
}

export default memo(StatCard)
