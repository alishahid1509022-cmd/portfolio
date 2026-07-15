/**
 * Navigation configuration — consumed by Navbar.
 * Update links and resume URL as the portfolio grows.
 */

export const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const resumeConfig = {
  label: 'Resume',
  href: '/resume.pdf',
  download: false,
}
