import { motion } from 'framer-motion'

const WEEKS = 26
const DAYS = 7

function pseudoRandom(seed) {
  const value = Math.sin(seed * 999) * 10000
  return value - Math.floor(value)
}

function levelFor(weekIndex, dayIndex) {
  const noise = pseudoRandom(weekIndex * 7 + dayIndex + 1)
  if (noise > 0.88) return 4
  if (noise > 0.72) return 3
  if (noise > 0.5) return 2
  if (noise > 0.28) return 1
  return 0
}

const LEVEL_CLASSES = [
  'bg-surface-elevated',
  'bg-primary/25',
  'bg-primary/45',
  'bg-primary/70',
  'bg-primary',
]

/**
 * Decorative contribution heatmap placeholder — replace with real GitHub
 * contribution data (e.g. via a GitHub GraphQL query) when available.
 */
function ContributionGraph() {
  const weeks = Array.from({ length: WEEKS }, (_, weekIndex) =>
    Array.from({ length: DAYS }, (_, dayIndex) => levelFor(weekIndex, dayIndex)),
  )

  return (
    <div className="hover-border-accent rounded-2xl border border-border-subtle bg-surface/60 p-6 backdrop-blur-xl sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <p className="text-heading-sm">Contribution Activity</p>
        <span className="text-caption text-foreground-subtle">Last 6 months (placeholder)</span>
      </div>

      <div className="mt-6 flex gap-1 overflow-x-auto pb-2">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((level, dayIndex) => (
              <motion.span
                key={dayIndex}
                className={`size-2.5 rounded-[3px] sm:size-3 ${LEVEL_CLASSES[level]}`}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: (weekIndex * DAYS + dayIndex) * 0.002 }}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-end gap-1.5 text-caption text-foreground-subtle">
        <span>Less</span>
        {LEVEL_CLASSES.map((levelClass) => (
          <span key={levelClass} className={`size-2.5 rounded-[3px] ${levelClass}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}

export default ContributionGraph
