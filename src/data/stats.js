import { projects } from './projects'
import { techStack } from './techStack'
import { githubStats } from './github'

const repoCount = githubStats.find((stat) => stat.id === 'repos')?.value ?? 0

/**
 * Headline statistics — consumed by the animated Stats section.
 * Numbers are derived from other data files where possible so they never
 * go stale as projects/skills/repos are added.
 */
export const stats = [
  { id: 'projects', label: 'Projects Completed', value: projects.length, suffix: '+', icon: 'rocket' },
  { id: 'technologies', label: 'Technologies', value: Object.keys(techStack).length, suffix: '+', icon: 'code' },
  { id: 'repos', label: 'GitHub Repositories', value: repoCount, suffix: '+', icon: 'github' },
  { id: 'internship', label: 'Current Internship', value: 1, displayValue: 'Dafi Labs', icon: 'briefcase' },
  { id: 'learning', label: 'Years of Learning', value: 3, suffix: '+', icon: 'graduation' },
]
