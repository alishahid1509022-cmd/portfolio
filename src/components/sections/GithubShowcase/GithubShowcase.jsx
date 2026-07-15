import { FaGithub, FaArrowUpRightFromSquare } from 'react-icons/fa6'
import { SectionHeading, Reveal } from '@/components/ui'
import { buttonClass } from '@/components/ui/button.variants'
import { githubProfileUrl, githubStats, pinnedRepos } from '@/data'
import GithubStatCard from './GithubStatCard'
import ContributionGraph from './ContributionGraph'
import RepoCard from './RepoCard'

function GithubShowcase() {
  return (
    <section
      id="github"
      className="container-app section-padding-sm scroll-mt-[4.5rem] border-t border-border-subtle"
      aria-label="GitHub Showcase"
    >
      <SectionHeading
        eyebrow="Open Source"
        title="GitHub Activity"
        description="A live look at how consistently I ship, contribute, and maintain code out in the open."
      />

      <Reveal delay={0.1} className="mt-8 flex justify-center">
        <a
          href={githubProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass({ variant: 'primary', size: 'lg' })}
        >
          <FaGithub className="size-4" />
          View GitHub Profile
        </a>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {githubStats.map((stat, index) => (
          <GithubStatCard key={stat.id} stat={stat} index={index} />
        ))}
      </div>

      <Reveal delay={0.1} className="mt-8">
        <ContributionGraph />
      </Reveal>

      <div className="mt-10">
        <Reveal>
          <p className="text-overline mb-6">Pinned Repositories</p>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {pinnedRepos.map((repo, index) => (
            <RepoCard key={repo.id} repo={repo} index={index} />
          ))}
        </div>
      </div>

      <Reveal className="mt-10 flex justify-center">
        <a
          href={`${githubProfileUrl}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass({ variant: 'outline', size: 'md' })}
        >
          View All Repositories
          <FaArrowUpRightFromSquare className="size-3" />
        </a>
      </Reveal>
    </section>
  )
}

export default GithubShowcase
