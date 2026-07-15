import { SectionHeading } from '@/components/ui'
import { currentlyWorking } from '@/data'
import CurrentlyWorkingCard from './CurrentlyWorkingCard'

function CurrentlyWorking() {
  return (
    <section
      id="currently-working-on"
      className="container-app section-padding-sm scroll-mt-[4.5rem] border-t border-border-subtle"
      aria-label="Currently Working On"
    >
      <SectionHeading
        eyebrow="Right Now"
        title="Currently Working On"
        description="What's actively occupying my time and curiosity these days."
      />

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {currentlyWorking.map((item, index) => (
          <CurrentlyWorkingCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  )
}

export default CurrentlyWorking
