import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui'
import { projects, projectCategories } from '@/data'
import ProjectFilter from './ProjectFilter'
import ProjectCard from './ProjectCard'

function Projects() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects
    return projects.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  return (
    <section
      id="projects"
      className="container-app section-padding-sm scroll-mt-[4.5rem] border-t border-border-subtle"
      aria-label="Featured Projects"
    >
      <SectionHeading
        eyebrow="Selected Work"
        title="Featured Projects"
        description="A collection of full-stack and frontend projects that demonstrate how I approach problems, from database design to pixel-level polish."
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className="mt-10"
      >
        <ProjectFilter
          categories={projectCategories}
          activeId={activeCategory}
          onChange={setActiveCategory}
        />
      </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </AnimatePresence>
      </div>

      {filteredProjects.length === 0 && (
        <p className="mt-10 text-center text-body-md">
          No projects in this category yet — check back soon.
        </p>
      )}
    </section>
  )
}

export default Projects
