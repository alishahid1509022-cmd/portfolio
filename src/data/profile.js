/**
 * Personal profile data — consumed by the Hero section (and later, About/Contact).
 */

export const profile = {
  name: 'Ali Shahid',
  initials: 'AS',
  role: 'Computer Science Student',
  currentPosition: {
    title: 'Full Stack Developer Intern',
    company: 'Dafi Labs',
  },
  taglineRoles: [
    'Computer Science Student',
    'Full Stack Developer',
    'React Developer',
    'Node.js Developer',
    'Software Engineer',
  ],
  introduction:
    "I build fast, accessible, and thoughtfully designed web experiences — turning complex problems into clean, reliable products from database to pixel.",
  tagline: 'Crafting clean, full-stack web experiences — one thoughtful detail at a time.',
  avatar: '/images/avatar.png',
}

export const contactInfo = {
  email: 'alishahid1509022@gmail.com',
  location: 'Pakistan',
  availability: 'Available for internships & freelance work',
  availableNow: true,
}

export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/alishahid1509022-cmd',
    icon: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ali-shahid-004034411',
    icon: 'linkedin',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:alishahid1509022@gmail.com',
    icon: 'email',
  },
]

export const heroTechIcons = [
  { id: 'react', icon: 'react', label: 'React' },
  { id: 'node', icon: 'node', label: 'Node.js' },
  { id: 'js', icon: 'javascript', label: 'JavaScript' },
  { id: 'ts', icon: 'typescript', label: 'TypeScript' },
  { id: 'tailwind', icon: 'tailwind', label: 'Tailwind CSS' },
  { id: 'mongodb', icon: 'mongodb', label: 'MongoDB' },
  { id: 'express', icon: 'express', label: 'Express' },
  { id: 'git', icon: 'git', label: 'Git' },
]
