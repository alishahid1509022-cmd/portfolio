import { lazy, Suspense } from 'react'
import { Hero } from '@/components/sections'

function lazySection(factory, exportName) {
  return lazy(() => factory().then((module) => ({ default: module[exportName] })))
}

const Skills = lazySection(() => import('@/components/sections/Skills'), 'Skills')
const Experience = lazySection(() => import('@/components/sections/Experience'), 'Experience')
const Education = lazySection(() => import('@/components/sections/Education'), 'Education')
const Stats = lazySection(() => import('@/components/sections/Stats'), 'Stats')
const CurrentlyWorking = lazySection(
  () => import('@/components/sections/CurrentlyWorking'),
  'CurrentlyWorking',
)
const Projects = lazySection(() => import('@/components/sections/Projects'), 'Projects')
const Certifications = lazySection(
  () => import('@/components/sections/Certifications'),
  'Certifications',
)
const GithubShowcase = lazySection(
  () => import('@/components/sections/GithubShowcase'),
  'GithubShowcase',
)
const CTA = lazySection(() => import('@/components/sections/CTA'), 'CTA')
const Contact = lazySection(() => import('@/components/sections/Contact'), 'Contact')

function SectionFallback() {
  return (
    <div className="container-app section-padding-sm" aria-hidden="true">
      <div className="h-6 w-40 animate-pulse rounded-full bg-surface-elevated" />
      <div className="mt-4 h-10 w-72 animate-pulse rounded-lg bg-surface-elevated" />
      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((key) => (
          <div key={key} className="h-48 animate-pulse rounded-2xl bg-surface-elevated" />
        ))}
      </div>
    </div>
  )
}

function Home() {
  return (
    <>
      <Hero />

      <section
        id="about"
        className="container-app section-padding-sm scroll-mt-[4.5rem] border-t border-border-subtle"
        aria-label="About"
      >
        <p className="text-overline mb-3">About</p>
        <h2 className="text-heading-lg">Section placeholder</h2>
        <p className="text-body-md mt-4 max-w-2xl">About content coming soon.</p>
      </section>

      <Suspense fallback={<SectionFallback />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Experience />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Education />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Stats />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <CurrentlyWorking />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Projects />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Certifications />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <GithubShowcase />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <CTA />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Contact />
      </Suspense>
    </>
  )
}

export default Home
