import { memo } from 'react'
import { FaCodeBranch, FaStar } from 'react-icons/fa6'
import { Reveal } from '@/components/ui'

function RepoCard({ repo, index }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <div className="hover-lift hover-border-accent flex h-full flex-col rounded-2xl border border-border-subtle bg-surface/60 p-5 backdrop-blur-xl">
        <p className="truncate font-mono text-body-sm font-medium text-primary">{repo.name}</p>
        <p className="text-body-sm mt-2 flex-1 text-foreground-muted">{repo.description}</p>

        <div className="mt-4 flex items-center gap-4 text-caption text-foreground-subtle">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-full"
              style={{ backgroundColor: repo.languageColor }}
              aria-hidden="true"
            />
            {repo.language}
          </span>
          <span className="inline-flex items-center gap-1">
            <FaStar className="size-3" aria-hidden="true" />
            {repo.stars}
          </span>
          <span className="inline-flex items-center gap-1">
            <FaCodeBranch className="size-3" aria-hidden="true" />
            {repo.forks}
          </span>
        </div>
      </div>
    </Reveal>
  )
}

export default memo(RepoCard)
