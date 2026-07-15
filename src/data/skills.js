/**
 * Skills grouped by category — consumed by the Skills section.
 * `level` is a 0–100 proficiency indicator shown as an animated progress bar.
 */

export const skillCategories = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: 'react',
    skills: [
      { key: 'html5', level: 90 },
      { key: 'css3', level: 85 },
      { key: 'javascript', level: 88 },
      { key: 'react', level: 85 },
      { key: 'tailwind', level: 88 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: 'node',
    skills: [
      { key: 'node', level: 80 },
      { key: 'express', level: 78 },
    ],
  },
  {
    id: 'languages',
    label: 'Programming Languages',
    icon: 'cpp',
    skills: [
      { key: 'javascript', level: 88 },
      { key: 'python', level: 75 },
      { key: 'cpp', level: 70 },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    icon: 'mongodb',
    skills: [
      { key: 'mongodb', level: 80 },
      { key: 'postgresql', level: 72 },
      { key: 'mysql', level: 74 },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    icon: 'git',
    skills: [
      { key: 'git', level: 85 },
      { key: 'github', level: 85 },
      { key: 'vscode', level: 92 },
      { key: 'postman', level: 78 },
    ],
  },
]
