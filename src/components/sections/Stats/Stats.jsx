import { SectionHeading } from '@/components/ui'
import { stats } from '@/data'
import StatCard from './StatCard'

function Stats() {
  return (
    <section
      id="stats"
      className="container-app section-padding-sm scroll-mt-[4.5rem] border-t border-border-subtle"
      aria-label="Statistics"
    >
      <SectionHeading
        eyebrow="By The Numbers"
        title="A Quick Snapshot"
        description="A few numbers that summarize where I am on my journey as a developer."
      />

      <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat, index) => (
          <StatCard key={stat.id} stat={stat} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Stats
