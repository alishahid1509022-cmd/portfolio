import { memo } from 'react'
import { motion } from 'framer-motion'
import { useCountUp } from '@/hooks'

function GithubStatCard({ stat, index }) {
  const [ref, value] = useCountUp(stat.value, { duration: 1.6 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="hover-lift hover-border-accent rounded-2xl border border-border-subtle bg-surface/60 p-6 text-center backdrop-blur-xl"
    >
      <p className="font-display text-3xl font-semibold text-gradient sm:text-4xl">
        {value.toLocaleString()}{stat.suffix}
      </p>
      <p className="mt-2 text-caption uppercase tracking-wide text-foreground-subtle">
        {stat.label}
      </p>
    </motion.div>
  )
}

export default memo(GithubStatCard)
