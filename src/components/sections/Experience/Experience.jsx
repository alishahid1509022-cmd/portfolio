import { SectionHeading } from '@/components/ui'
import { experiences } from '@/data'
import ExperienceCard from './ExperienceCard'

function Experience() {
  return (
    <section
      id="experience"
      className="container-app section-padding-sm scroll-mt-[4.5rem] border-t border-border-subtle"
      aria-label="Experience"
    >
      <SectionHeading
        eyebrow="Career Journey"
        title="Experience"
        description="Hands-on, production-facing work building full-stack features as part of a real engineering team."
      />

      <ol className="mt-14 max-w-3xl">
        {experiences.map((experience, index) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            index={index}
            isLast={index === experiences.length - 1}
          />
        ))}
      </ol>
    </section>
  )
}

export default Experience
