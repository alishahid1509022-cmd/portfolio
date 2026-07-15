import { SectionHeading } from '@/components/ui'
import { certifications } from '@/data'
import CertificationCard from './CertificationCard'

function Certifications() {
  return (
    <section
      id="certifications"
      className="container-app section-padding-sm scroll-mt-[4.5rem] border-t border-border-subtle"
      aria-label="Certifications"
    >
      <SectionHeading
        eyebrow="Continuous Learning"
        title="Certifications"
        description="Courses and certifications I've completed to sharpen specific skills along the way."
      />

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((certification, index) => (
          <CertificationCard key={certification.id} certification={certification} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Certifications
