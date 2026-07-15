import { motion } from 'framer-motion'
import { FaGraduationCap, FaLocationDot } from 'react-icons/fa6'
import { Card, Badge, SectionHeading, Reveal } from '@/components/ui'
import { education } from '@/data'

function Education() {
  return (
    <section
      id="education"
      className="container-app section-padding-sm scroll-mt-[4.5rem] border-t border-border-subtle"
      aria-label="Education"
    >
      <SectionHeading
        eyebrow="Academic Background"
        title="Education"
        description="The foundation behind the code — core computer science theory paired with hands-on practice."
      />

      <div className="mt-14 flex flex-col gap-6">
        {education.map((item, index) => (
          <Reveal key={item.id} delay={index * 0.1}>
            <Card variant="default" size="lg" hover>
              <div className="flex flex-wrap items-start gap-5">
                <motion.span
                  className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-border-accent bg-primary-subtle text-primary shadow-glow-sm"
                  whileHover={{ scale: 1.08, rotate: -4 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <FaGraduationCap className="size-6" aria-hidden="true" />
                </motion.span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-heading-sm">{item.degree}</h3>
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-body-sm text-foreground-muted">
                    <span>{item.university}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <FaLocationDot className="size-3 text-foreground-subtle" aria-hidden="true" />
                      {item.location}
                    </span>
                  </p>
                  <p className="mt-1 text-caption text-foreground-subtle">{item.graduation}</p>

                  <div className="mt-5">
                    <p className="text-overline mb-3">Relevant Coursework</p>
                    <div className="flex flex-wrap gap-2">
                      {item.coursework.map((course) => (
                        <Badge key={course} variant="default" size="md">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Education
