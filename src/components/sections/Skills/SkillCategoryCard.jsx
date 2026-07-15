import { memo } from 'react'
import { Card, Reveal } from '@/components/ui'
import { getTech } from '@/data'
import SkillProgressBar from './SkillProgressBar'

function SkillCategoryCard({ category, index }) {
  const { icon: CategoryIcon, color } = getTech(category.icon)

  return (
    <Reveal delay={index * 0.1} className="h-full">
      <Card variant="default" size="lg" hover className="group h-full">
        <div className="mb-6 flex items-center gap-3">
          <span
            className="flex size-11 items-center justify-center rounded-xl border border-border-accent bg-primary-subtle transition-default group-hover:scale-105"
            style={{ color }}
            aria-hidden="true"
          >
            <CategoryIcon className="size-5" />
          </span>
          <h3 className="text-heading-sm">{category.label}</h3>
        </div>

        <div className="flex flex-col gap-5">
          {category.skills.map((skill, skillIndex) => (
            <SkillProgressBar
              key={skill.key}
              skillKey={skill.key}
              level={skill.level}
              index={skillIndex}
            />
          ))}
        </div>
      </Card>
    </Reveal>
  )
}

export default memo(SkillCategoryCard)
