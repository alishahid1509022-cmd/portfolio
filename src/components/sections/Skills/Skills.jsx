import { SectionHeading } from '@/components/ui'
import { skillCategories } from '@/data'
import SkillCategoryCard from './SkillCategoryCard'

function Skills() {
  return (
    <section
      id="skills"
      className="container-app section-padding-sm scroll-mt-[4.5rem] border-t border-border-subtle"
      aria-label="Skills"
    >
      <SectionHeading
        eyebrow="What I Work With"
        title="Skills &amp; Technologies"
        description="A snapshot of the languages, frameworks, and tools I use to design, build, and ship full-stack applications."
      />

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => (
          <SkillCategoryCard key={category.id} category={category} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Skills
